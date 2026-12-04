/**
 * @typedef Dep
 *   Dependency info.
 * @property {string} name
 *   Name of the dependency.
 * @property {string} license
 *   License of the dependency.
 * @property {ReadonlyArray<Readonly<License>>} licenses
 *   Licenses from the source.
 * @property {string | undefined} homepage
 *   Homepage of the dependency.
 * @property {ReadonlyArray<string>} notices
 *   Notices from the source.
 * @property {'git_submodule'} type
 *   Type of dependency.
 * @property {string} version
 *   Version of the dependency.
 */

/**
 * @typedef Info
 *   Info about a grammar.
 * @property {ReadonlyArray<string> | undefined} dependencies
 *   Dependencies of the grammar.
 * @property {string | undefined} homepage
 *   Homepage of the project.
 * @property {string | undefined} license
 *   License of the project.
 */

/**
 * @typedef License
 *   License info.
 * @property {string | undefined} sources
 *   Sources of license.
 * @property {string} text
 *   Text of license.
 */

import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import process from 'node:process'
import {parse as parseYaml} from 'yaml'
import {all} from '../index.js'

/** @type {Record<string, Record<string, boolean>>} */
const graph = parseYaml(
  await fs.readFile(new URL('graph.yml', import.meta.url), 'utf8')
)

const ghKey = process.env.GITHUB_TOKEN || process.env.GH_TOKEN

if ('fetch' in globalThis) {
  list()
} else {
  console.log('`fetch` missing in global scope, not generating')
}

async function list() {
  const base = new URL(import.meta.url)
  const infoFolder = new URL('info/', base)

  const scopes = new Set(all.map((d) => d.scopeName))
  const grammarsBody = await readOrFetch(
    new URL('grammars.yml', base),
    new URL(
      'https://raw.githubusercontent.com/github-linguist/linguist/master/grammars.yml'
    )
  )
  assert.ok(grammarsBody, 'expected grammars')
  /** @type {Record<string, ReadonlyArray<string>>} */
  const grammars = parseYaml(grammarsBody)
  await fs.mkdir(infoFolder, {recursive: true})
  /** @type {Map<string, string>} */
  const scopeToVendor = new Map()
  /** @type {Map<string, Array<string>>} */
  const vendorToScope = new Map()

  const prefix = 'vendor/grammars/'

  const rawVendors = Object.keys(grammars).filter((vendor) => {
    if (!vendor.startsWith(prefix)) {
      console.warn('ignoring funky vendor `%s`', vendor)
      return false
    }

    return true
  })

  for (const rawVendor of rawVendors) {
    const packagedScopes = grammars[rawVendor]

    for (const scopeName of packagedScopes) {
      if (!scopes.has(scopeName)) {
        // Not used by any of the main grammars, or its dependencies.
        continue
      }

      const slash = rawVendor.indexOf('/', prefix.length)
      const vendor = rawVendor.slice(
        prefix.length,
        slash === -1 ? undefined : slash
      )
      let vendorToScopes = vendorToScope.get(vendor)
      if (vendorToScopes) {
        vendorToScopes.push(scopeName)
      } else {
        vendorToScopes = [scopeName]
        vendorToScope.set(vendor, vendorToScopes)
      }

      scopeToVendor.set(scopeName, vendor)
    }
  }

  /** @type {Array<string>} */
  const vendors = [...new Set(vendorToScope.keys())].sort()

  const rawInfo = await Promise.all(
    vendors.map((vendor) =>
      readOrFetch(
        new URL(vendor + '.yml', infoFolder),
        new URL(
          'https://raw.githubusercontent.com/github-linguist/linguist/master/vendor/licenses/git_submodule/' +
            vendor +
            '.dep.yml'
        )
      )
    )
  )

  let index = -1
  const thirdPartyStuff = [
    `THIRD-PARTY SOFTWARE NOTICES AND INFORMATION

This project incorporates material from the project(s) listed below
(collectively, “Third Party Code”).
The author(s) of starry-night are not the original author(s) of the Third Party
Code.
The original copyright notice and license under which the author(s) received
such Third Party Code are set out below.
This Third Party Code is licensed to you under their original license terms set
forth below.

The following files/folders contain third party software:`
  ]

  /** @type {Array<Promise<undefined>>} */
  const commentPromises = []

  /** @type {Record<string, Readonly<Info>>} */
  const scopeToInfo = {}

  while (++index < vendors.length) {
    const vendor = vendors[index]
    const scopes = vendorToScope.get(vendor)
    const infoBody = rawInfo[index]
    assert.ok(scopes)

    if (!infoBody) {
      console.log('No info for `%s`', vendor)
      continue
    }

    /** @type {Readonly<Dep>} */
    const info = parseYaml(infoBody)
    const license =
      info.license === 'other' || info.license === 'permissive'
        ? undefined
        : info.license
    const homepage = info.homepage
      ? info.homepage.replace(/\.git$/, '')
      : undefined

    let scopeIndex = -1

    let comment =
      '// This is a TextMate grammar distributed by `starry-night`.\n// This grammar is'

    if (homepage) {
      comment += ' developed at\n// <' + homepage + '>\n// and'
    }

    comment += license ? ' licensed `' + license + '`' : ' licensed permissive'

    comment +=
      '.\n// See <https://github.com/wooorm/starry-night> for more info.\n'

    while (++scopeIndex < scopes.length) {
      const scope = scopes[scopeIndex]

      const dependencies = Object.hasOwn(graph, scope) ? graph[scope] : {}
      /** @type {Array<string>} */
      const required = []

      for (const [dep, enabled] of Object.entries(dependencies)) {
        if (enabled) {
          required.push(dep)
        }
      }

      scopeToInfo[scope] = {
        dependencies: required.length === 0 ? undefined : required,
        homepage,
        license
      }

      commentPromises.push(
        (async function () {
          const url = new URL('../lang/' + scope + '.js', import.meta.url)
          const file = String(await fs.readFile(url))
          if (!file.startsWith(comment)) {
            await fs.writeFile(url, comment + file)
          }
        })()
      )
    }

    thirdPartyStuff.push(`${'='.repeat(105)}
Files in \`starry-night\`: ${scopes.map((d) => `lang/${d}.js`).join(', ')}
From source: <${homepage || ''}>
SPDX: ${license || 'permissive'}
${'-'.repeat(105)}
${info.licenses
  .map((d) => `License from source file: ${d.sources || '?'}\n\n${d.text}`)
  .join('\n\n')}`)
  }

  await fs.writeFile('notice', thirdPartyStuff.join('\n\n'))
  await fs.writeFile(
    new URL('info.js', import.meta.url),
    '/** @type {Record<string, {homepage?: string, license?: string, dependencies?: ReadonlyArray<string>}>} */\nexport const info = ' +
      JSON.stringify(scopeToInfo, undefined, 2) +
      '\n'
  )
}

/**
 * Get a file.
 *
 * @param {Readonly<URL>} localUrl
 *   URL to file system.
 * @param {Readonly<URL>} remoteUrl
 *   URL to remote.
 * @returns {Promise<string | undefined>}
 *   Content, if local or remote.
 */
async function readOrFetch(localUrl, remoteUrl) {
  try {
    return String(await fs.readFile(localUrl))
  } catch (error) {
    const exception = /** @type {NodeJS.ErrnoException} */ (error)
    if (exception.code !== 'ENOENT') {
      throw exception
    }
  }

  const response = await fetch(
    remoteUrl,
    ghKey ? {headers: {Authorization: 'bearer ' + ghKey}} : undefined
  )

  if (response.status === 404) {
    console.error(
      'Could not find `%s`' + (ghKey ? ', is `GH_TOKEN` valid?' : ''),
      remoteUrl
    )
    return
  }

  assert.ok(
    response.ok,
    'Could not fetch `' + remoteUrl + '`: ' + response.status
  )

  const responseText = await response.text()
  await fs.writeFile(localUrl, responseText)
  return responseText
}
