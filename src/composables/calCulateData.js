export const sumAllPrice = function(curData, weekDays) {
  const allDuringTime = curData.map((d, index) => d[weekDays[index]])
  return allDuringTime.reduce((p, t) => p + calDailyExpensese(t.morning) + calDailyExpensese(t.afternoon) + calDailyExpensese(t.dinner), 0);
}

export const calDailyExpensese = data => data.reduce((p, d) => p + d.price, 0);