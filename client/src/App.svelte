<script>

import * as api from './api.js'

let inputValue = ''
let isLoading = false
let results = undefined

function onInput(ev) {
  inputValue = ev.target.value
}

function onSubmitForm(ev) {
  ev.preventDefault()

  isLoading = true

  api.search(inputValue)
  .then(response => {
    results = response
  })
}
</script>

<style>
.App {
  width: 100%;
  height: 100%;
  padding: 2em;
}
.App__title {
  color: black;
}
</style>

<div class="App">

  <h1 class="App__title">Phenotyper</h1>

  <form on:submit={onSubmitForm}>
    <input type="text" value={inputValue} on:input={onInput} />
    <button>Search</button>
  </form>

  {#if results !== undefined}
  <ul>
    {#each results as result}
    <li>{result}</li>
    {/each}
  </ul>
  {/if}

</div>
