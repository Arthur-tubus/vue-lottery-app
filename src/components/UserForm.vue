<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/yup'
import { useForm } from 'vee-validate'
import { computed, reactive, useId } from 'vue'
import * as yup from 'yup'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'
import type { CreateUserDto, Gender } from '@/types/user'

const props = withDefaults(
  defineProps<{ initial?: CreateUserDto; submitLabel?: string; isSubmitting?: boolean; errorMessage?: string | null }>(),
  { initial: undefined, submitLabel: 'Save', isSubmitting: false, errorMessage: null },
)
const emit = defineEmits<{ submit: [values: CreateUserDto] }>()

const schema = toTypedSchema(
  yup.object({
    firstName: yup.string().trim().required('First name is required'),
    lastName: yup.string().trim().required('Last name is required'),
    email: yup.string().trim().required('Email is required').email('Enter a valid email address'),
    username: yup.string().trim().required('Username is required').min(3, 'Username must be at least 3 characters'),
    password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
    age: yup
      .string()
      .required('Age is required')
      .matches(/^\d+$/, 'Age must be a whole number')
      .test('age-range', 'Age must be between 1 and 120', (value) => Number(value) >= 1 && Number(value) <= 120),
    gender: yup.mixed<Gender>().oneOf(['male', 'female'], 'Select gender').required('Gender is required'),
    phone: yup.string().trim().required('Phone is required'),
  }),
)

const { defineField, errors, handleSubmit, validateField } = useForm({
  validationSchema: schema,
  initialValues: {
    firstName: props.initial?.firstName ?? '',
    lastName: props.initial?.lastName ?? '',
    email: props.initial?.email ?? '',
    username: props.initial?.username ?? '',
    password: props.initial?.password ?? '',
    age: props.initial ? String(props.initial.age) : '',
    gender: props.initial?.gender,
    phone: props.initial?.phone ?? '',
  },
})

type StringField = 'firstName' | 'lastName' | 'email' | 'username' | 'password' | 'age' | 'phone'

// Поле як рядок без undefined. Після першої помилки воно перевіряється при кожному введенні
function useStringField(name: StringField) {
  const [model] = defineField(name, (state) => ({ validateOnModelUpdate: state.errors.length > 0 }))
  return computed({
    get: () => model.value ?? '',
    set: (value: string) => {
      model.value = value
    },
  })
}

const fields = reactive({
  firstName: useStringField('firstName'),
  lastName: useStringField('lastName'),
  email: useStringField('email'),
  username: useStringField('username'),
  password: useStringField('password'),
  age: useStringField('age'),
  phone: useStringField('phone'),
})

const [gender] = defineField('gender')
const genderModel = computed({
  get: () => gender.value ?? '',
  set: (value: string) => {
    gender.value = value as Gender
  },
})
const genderId = useId()

const onSubmit = handleSubmit((values) => {
  emit('submit', { ...values, age: Number(values.age) })
})
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <div class="form-grid">
      <BaseInput v-model="fields.firstName" label="First name" placeholder="Enter first name" :error="errors.firstName" @blur="validateField('firstName')" />
      <BaseInput v-model="fields.lastName" label="Last name" placeholder="Enter last name" :error="errors.lastName" @blur="validateField('lastName')" />
      <BaseInput v-model="fields.email" label="Email" type="email" placeholder="Enter email" :error="errors.email" @blur="validateField('email')" />
      <BaseInput v-model="fields.username" label="Username" placeholder="Enter username" :error="errors.username" @blur="validateField('username')" />
      <BaseInput v-model="fields.password" label="Password" type="password" placeholder="Enter password" :error="errors.password" @blur="validateField('password')" />
      <BaseInput v-model="fields.age" label="Age" placeholder="Enter age" :error="errors.age" @blur="validateField('age')" />
      <div class="mb-3">
        <label :for="genderId" class="form-label fw-semibold mb-1">Gender</label>
        <select :id="genderId" v-model="genderModel" class="form-select" :class="{ 'is-invalid': errors.gender }" @blur="validateField('gender')">
          <option value="" disabled>Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <div v-if="errors.gender" class="invalid-feedback">{{ errors.gender }}</div>
      </div>
      <BaseInput v-model="fields.phone" label="Phone" type="tel" placeholder="Enter phone" :error="errors.phone" @blur="validateField('phone')" />
    </div>
    <p v-if="errorMessage" class="text-danger small" role="alert">{{ errorMessage }}</p>
    <div class="text-end mt-2">
      <BaseButton type="submit" :disabled="isSubmitting">{{ isSubmitting ? 'Saving…' : submitLabel }}</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 16px;
}
@media (max-width: 600px) {
  .form-grid { grid-template-columns: 1fr; }
}
</style>
