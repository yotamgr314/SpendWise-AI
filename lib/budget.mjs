const money = x => Math.round((x+Number.EPSILON)*100)/100;
function number(x,min,max){if(typeof x!=='number'||!Number.isFinite(x)||x<min||x>max)throw new Error('Invalid budget value');return x;}
export function analyzeBudget(input){
 if(!input||!Array.isArray(input.expenses)||input.expenses.length>1000)throw new Error('Invalid expenses');
 const income=number(input.income,0,1e8)+number(input.other,0,1e8), start=number(input.start,0,1e9), years=number(input.years,1,50), goal=number(input.goal,0,1e9);
 let gross=0,personal=0;
 for(const e of input.expenses){const amount=number(e.amount,0,1e8), share=number(e.share,0,100);if(![1,2,3,12].includes(e.period))throw new Error('Invalid period');gross+=amount/e.period;personal+=amount/e.period*share/100;}
 const balance=money(income-personal);
 return {income:money(income),gross:money(gross),personal:money(personal),partner:money(gross-personal),balance,savingsRate:income?money(balance/income*100):null,projected:money(start+balance*12*years),monthsToGoal:goal<=start?0:balance>0?Math.ceil((goal-start)/balance):null,years,assumptions:'Constant income and spending; no interest or inflation'};
}
