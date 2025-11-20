<template>
  <v-footer color="transparent" class="pa-6 justify-center">
    <div class="text-center grey--text text--darken-1 text-caption">
      <div class="mb-2">
        Developed with
        <v-icon small color="pink lighten-2" class="mx-1">mdi-heart</v-icon>
        and
        <v-icon small color="green lighten-1" class="mx-1">mdi-vuejs</v-icon>
      </div>
      <div>
        &copy; {{ new Date().getFullYear() }} Aaron Wu. All rights reserved.
      </div>
    </div>
  </v-footer>
</template>

<script>
export default {
  name: 'MyFooter'
}
</script>