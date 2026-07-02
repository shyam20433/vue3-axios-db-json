
<script setup>
import toApiBtn from '@/components/toApiBtn.vue';
import router from '@/router';

import toFormBtn from '@/components/toFormBtn.vue';
import toStateBtn from '@/components/toStateBtn.vue';

function toapi(){
  router.push('/api')
}
function toform(){
  router.push('/form')
}
function tostate(){
  router.push('/state')
}
</script>

<template>

<div id="container">

<toFormBtn @form="toform" />
<toApiBtn @api="toapi" />
<toStateBtn @state="tostate" />
</div>
</template>

<style>
#container{
  display: flex;
  gap: 20px;
}
</style>
