function isEmpty(value) {
  if (value == null) return true // null 或 undefined
  if (value === '') return true
  if (Array.isArray(value) && value.length === 0) return true
  if (typeof value === 'object' && Object.keys(value).length === 0) return true
  return false
}

//去除 null、undefined、''、[]、{}
export function removeEmpty(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([_, v]) => !isEmpty(v)))
}
