<script setup>

import { ref } from 'vue';

const firstname = ref('');
const lastname = ref('');
const developerCount = ref(0);
const hasRegistered = ref(false);

function updateRegisteredDeveoperInfo(developer){
  firstname.value = developerCount.value;
  lastname.value = developerCount.value;
  hasRegistered.value = true;
  console.log('Developer registratio: ', developer);
}

function resetRegisteredDeveoperInfo(){
  firstname.value = '';
  lastname.value = '';
  hasRegistered.value = false;
  console.log('Developer registratio: ');
}

function updateDeveloperCount(count){
  const dev =
}

</script>

<template>


</template>
