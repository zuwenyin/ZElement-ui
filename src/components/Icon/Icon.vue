<script setup lang="ts" name="ZICon">
defineOptions({
  inheritAttrs: false
})
const props = defineProps<{
  icon: string;
  size?: string;
  rotation?: string;
  beat?: boolean;
  beatFade?: boolean;
  bounce?: boolean;
  fade?: boolean;
  flip?: boolean | string;
  shake?: boolean;
  spin?: boolean;
  spinPulse?: boolean
  spinReverse?: boolean
  color?: string;
  type?: string;
}>()

const omit = (obj: Record<string, unknown>, omitKeyArr: string[]) => {
  const newProps: Record<string, unknown> = {}
  Object.entries(obj).forEach(([key, value]) => {
    if (!omitKeyArr.includes(key)) {
      (newProps[key] = value);
    }
  })
  return newProps;
}

const filterProps = omit(props, ["type"]);
console.log('filterProps', filterProps);

</script>

<template>
  <i class="z-icon" :class="{ [`z-icon-${type}`]: type }">
    <!-- <font-awesome-icon :icon :size :rotation :beat :beatFade :bounce :fade :flip :shake :spin :spinReverse :spinPulse
      :color :type /> -->
    <font-awesome-icon v-bind="filterProps" />
  </i>

</template>

<style lang="scss" scoped></style>
