<script setup>
  import { ref } from 'vue';
  const firstname = ref('');
  const lastname = ref('');
  const errorMessage = ref('');

  const emit = defineEmits(['developer-registered', 'registration-deferred']);

  function submitRegistrationRequest() {
    let submittedFirstname = firstname.value.toString().trim();
    let submittedLastname = lastname.value.toString().trim();
    if(submittedFirstname || submittedLastname) {
      console.log('Registrering developer');
      emit('developer-registered', {

        firstname: submittedFirstname,
        lastname: submittedLastname
      });
      errorMessage.value = '';
    } else {
      console.log('cannot register: both fields are required');
      errorMessage.value = 'Please provide a firstname or lastname';
    }
  }

  function  deferRegistratio(){
    console.log('Deferred developer');
    emit('developer-registered', {firstname: '', lastname: ''});

    errorMessage.value = '';

  }

  function clearFields() {
    firstname.value = '';
    lastname.value = '';
    errorMessage.value = '';

  }





</script>

<template>

</template>

<style scoped>

</style>