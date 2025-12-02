<script setup>
import { ref } from 'vue'

const rasm = ref("https://cdn.pixabay.com/photo/2017/05/09/13/33/laptop-2298286_960_720.png")

const sayt = ref("https://google.com")

</script>
<template>
    <div class="bind">
        <img :src="rasm" width="150" class="src">
        <a :href="sayt" target="_blank" class="href">Saytga o‘tish</a>
    </div>
</template>
