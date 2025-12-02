<script setup>
import { ref } from 'vue'

const matn = ref("")
const ism = ref("")
const familiya = ref("")
const xabar = ref("")



</script>
<template>
    <div class="list">
        <div class="div">
            <button @click="matn = 'Bosding!'" class="btn1">Bos !</button>
            <p class="p">{{ matn }}</p>
        </div>
        <div class="div">
            <!-- ChatGPT dan ko'chirganim yo'q "$event.target.value" - bu inputdan kiritilgan ma'lumotni oladi -->
            <input @change="ism = $event.target.value" class="btn2">
            <p class="p">{{ ism }}</p>
        </div>
        <div class="div">
            <input @input="familiya = $event.target.value" class="btn3">
            <p class="p">{{ familiya }}</p>
        </div>
        <div class="div">
            <!-- @submit.prevent - bu formani submit qilishni oldini olish va formani reset qilishni oldini olish -->
            <form @submit.prevent="xabar = 'Yuborildi!'" class="btn4">
                <button type="submit">Yubor</button>
            </form>
            <p class="p">{{ xabar }}</p>
        </div>
    </div>


</template>
