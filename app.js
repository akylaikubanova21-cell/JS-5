//while, do while, for

// while(условие) { 
//   //действие кода
// }

// let num = 10
// while (num > 0) {
// 	console.log('обратный отсчет:',num)
// 	num--
// }

// do {
// 	// код
// } while (условие)

// let num = 0
// do {
// 	console.log ('Повтор', num);
// 	num++
// } while (num < 10)

// for (let i = 1; i <= 5; i++) {
//     console.log('num', i)
// }

//i, j, k. - переменный

// 

// let num = 100

// do{
//   console.log('Повтор',num)
//   num--
// } while( num >= 0)

//   let d = 10 ------
//  do { d = prompt ('Введите число выше 10')
//  } while (d <= 10) 
//   alert ('правильно')









let num = 10;     //let - нужно изменить

if (num / 5 === 1) {
    console.log("Coca");
}

let s = true;
for (let i = 2; i < num; i++) {
    if (num % i === 0) {
        s = false;
        break;
    }
}

if (!s && num > 1) {
    console.log("Coca Cola");
}




