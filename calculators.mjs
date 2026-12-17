function positive(n,label){if(typeof n!== 'number'||!Number.isFinite(n)||n<=0)throw new RangeError(label);return n}
function result(n){if(!Number.isFinite(n)||n<=0)throw new RangeError('Numerical range');return n}
export function heartRate(rrMs){return result(60000/positive(rrMs,'RR'))}
export function qtc(qtMs,rrMs){positive(qtMs,'QT');const rr=positive(rrMs,'RR')/1000;if(qtMs>=rrMs)throw new RangeError('QT must be shorter than RR in this exercise');return {bazett:result(qtMs/Math.sqrt(rr)),fridericia:result(qtMs/Math.cbrt(rr))}}
export function bmi(kg,cm){return result(positive(kg,'Mass')/(positive(cm,'Height')/100)**2)}
export function ecgDuration(mm,speed){if(![25,50].includes(speed))throw new RangeError('Speed');return result(1000*positive(mm,'Distance')/speed)}
