import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // state
  const userName = ref('Vasili Savitski')
  const email = ref('vasili@gmail.com')
  const memberSince = ref('8/12/2020')
  const personalizedSignature = ref('人生是旷野，去追寻风和自由吧')
  const pfp = ref('https://picsum.photos/id/22/200/300')
  const is2FAEnabled = ref(false)

  // actions
  function toggle2FA() {
    is2FAEnabled.value = !is2FAEnabled.value
  }

  function changeUserName(newName: string) {
    userName.value = newName
  }

  return {
    userName,
    email,
    memberSince,
    personalizedSignature,
    pfp,
    is2FAEnabled,
    toggle2FA,
    changeUserName,
  }
})
