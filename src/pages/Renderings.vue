<script setup>
import { ref } from "vue";

const ball = ref(79);

const students = ref([
    { id: 1, ism: "Sohibjon", familiya: "Zoirov", yosh: 14 },
    { id: 2, ism: "Sanjar", familiya: "Qo'chqorov", yosh: 12 },
    { id: 3, ism: "Asil", familiya: "Davronov", yosh: 16 },
    { id: 4, ism: "Islom", familiya: "Bobojonov", yosh: 19 },
    { id: 5, ism: "Ozod", familiya: "Maxsitullayev", yosh: 17 }
]);
</script>
<template>
    <div class="rens">
        <div class="ren1">
            <h1>Conditional rendering</h1>
            <h2>v-if, v-else-if, v-else</h2>
            <h2>Sizning balingiz: {{ ball }}</h2>
            <h3 v-if="ball > 80">A'lo</h3>
            <h3 v-else-if="ball > 70">Qoniqarli</h3>
            <h3 v-else-if="ball > 55">Qoniqarsiz</h3>
            <h3 v-else-if="ball > 40">Yomon</h3>
            <h3 v-else>Yiqilding</h3>
        </div>
        <div class="ren2">
            <h1>List rendering</h1>
            <h2>v-for</h2>
            <ul>
                <li v-for="student in students">{{ student.familiya }} {{ student.ism }}, yoshi: {{ student.yosh }}</li>
            </ul>
        </div>
        <div class="ren3">
            <h1>Declarative rendering</h1>
            <h2>Ikkitalik jingalak qavs</h2>
            <p>Umumiy o‘quvchilar soni: {{ students.length }}</p>
        </div>
    </div>
</template>