<template>
  <div class="max-w-md mx-auto">
    <NH2 class="mb-4">登录</NH2>
    <p class="text-base mb-6 text-gray-600">
      欢迎回来，请登录您的账户
    </p>
    
    <NForm
      ref="formRef"
      :model="formData"
      :rules="rules"
      @submit.prevent="submit"
    >
      <NFormItem path="email" label="邮箱">
        <NInput
          v-model:value="formData.email"
          placeholder="请输入邮箱地址"
          type="email"
          size="large"
        />
      </NFormItem>

      <NFormItem path="password" label="密码">
        <NInput
          v-model:value="formData.password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="请输入密码"
          size="large"
        >
          <template #suffix>
            <NButton
              text
              @click="showPassword = !showPassword"
            >
              <NIcon :component="showPassword ? EyeOffOutline : EyeOutline" />
            </NButton>
          </template>
        </NInput>
      </NFormItem>

      <div class="flex justify-between items-center mb-6">
        <NCheckbox v-model:checked="formData.keepLoggedIn">
          保持登录状态
        </NCheckbox>
      </div>

      <NButton
        type="primary"
        size="large"
        block
        @click="submit"
        :loading="loading"
      >
        登录
      </NButton>
    </NForm>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { 
  NForm, 
  NFormItem, 
  NInput, 
  NButton, 
  NCheckbox, 
  NH2, 
  NIcon,
  useMessage,
  type FormInst,
  type FormRules
} from 'naive-ui'
import { EyeOutline, EyeOffOutline } from '@vicons/ionicons5'

const { push } = useRouter()
const message = useMessage()
const formRef = ref<FormInst | null>(null)
const showPassword = ref(false)
const loading = ref(false)

const formData = reactive({
  email: '',
  password: '',
  keepLoggedIn: false,
})

const rules: FormRules = {
  email: [
    { required: true, message: '请输入邮箱地址' },
    { type: 'email', message: '请输入有效的邮箱地址' }
  ],
  password: [
    { required: true, message: '请输入密码' },
    { min: 6, message: '密码长度不能少于6位' }
  ]
}

const submit = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true
      // 模拟登录请求
      setTimeout(() => {
        message.success('登录成功！')
        push({ name: 'dashboard' })
        loading.value = false
      }, 1000)
    }
  })
}
</script>
