import { useContext, useMemo } from 'react'
import { MorioContext } from '@freesewing/react/context/Morio'
import { urls } from '@freesewing/config'
import { RestClient } from '@freesewing/react/lib/RestClient'

/*
 * Get Morio URL from config
 * This is the default though.
 * You can set a custom one via the MorioContext
 */
const { morio } = urls

/**
 * The useMorio hook
 *
 * This hook provides access to the Morio API
 */
export function useMorio(headers = {}) {
  /*
   * Grab the URL from the context
   */
  const { url } = useContext(MorioContext)

  /*
   * Memoize this call for efficiency
   */
  const morio = useMemo(() => new Morio(url, headers), [])

  return morio
}

/**
 * This creates a morio instance and stores the authentication data
 *
 * @param {string} url - The (base) URL to connect to
 * @param {object} headers - Any headers to add (for authentication)
 */
function Morio(url = false, headers = {}) {
  this.headers = headers
  this.restClient = new RestClient(url || morio, this.headers)
  this.delete = this.restClient.delete
  this.get = this.restClient.get
  this.patch = this.restClient.patch
  this.put = this.restClient.put
  this.post = this.restClient.post
  this.url = url
}

/*
 * Submit a new showcase
 *
 * @param {object} data
 * @return {array} result - The REST response, a [status, data] array
 */
Morio.prototype.addShowcase = async function (data) {
  return await this.post(`/eda/webhooks/add/showcase`, data)
}

/*
 * Get the status of a submitted showcase
 *
 * @param {object} data
 * @return {array} result - The REST response, a [status, data] array
 */
Morio.prototype.getShowcaseStatus = async function (id = false) {
  return await this.get(`/eda/webhooks/status/showcase${id ? '/' + id : ''}`)
}
