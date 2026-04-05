import AsyncStorage from '@react-native-async-storage/async-storage'

const FIRST_LAUNCH_KEY = 'first_launch_done'

export const isFirstLaunch = async (): Promise<boolean> => {
  const value = await AsyncStorage.getItem(FIRST_LAUNCH_KEY)
  return value === null
}

export const setFirstLaunchDone = async () => {
  await AsyncStorage.setItem(FIRST_LAUNCH_KEY, 'true')
}