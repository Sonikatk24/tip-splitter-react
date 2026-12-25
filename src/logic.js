export const share=(bill,tip,n)=>n>0?(bill*(1+tip/100)/n).toFixed(2):'0.00'
