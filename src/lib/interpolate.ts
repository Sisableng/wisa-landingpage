export function interpolate(
  template: string,
  variables: Record<string, string>
) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    Object.hasOwn(variables, key) ? variables[key] : match
  )
}
