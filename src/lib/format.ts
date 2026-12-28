const formatters = new Map<string, Intl.NumberFormat>()

export function formatMoney(amount: number, locale: string) {
  let formatter = formatters.get(locale)
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    })
    formatters.set(locale, formatter)
  }
  return formatter.format(amount)
}

export function formatDate(isoDate: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`))
}
