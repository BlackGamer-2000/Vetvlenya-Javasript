let mark = 0;
if (mark == 2 || mark == 3) {
    console.log('Вы получили плохую оценку')
} else if (mark == 4 || mark == 5) {
    console.log('Вы получили хорошую оценку')
} else {
    console.log('Кажется, кто-то остался без майнкрафта на неделю')
}

let num = 4
switch (num) {
    case (0):
        console.log('Это число 0')
        break
    case (1):
        console.log('Это число 1')
        break
    case (2):
    case (3):
        console.log('Это число 2 или 3')
        break
    default:
        console.log('Неизвестное число')
        break
}

let Sveta1 = +prompt ('Введите кол-во очков у Светы за 1-ый раунд')
let Sveta2 = +prompt ('Введите кол-во очков у Светы за 2-ой раунд')
let Sveta3 = +prompt ('Введите кол-во очков у Светы за 3-ий раунд')
let Sveta = (Sveta1 + Sveta2 + Sveta3)/3
console.log (Sveta, 'Света')

let Maksim1 = +prompt ('Введите кол-во очков у Максима за 1-ый раунд')
let Maksim2 = +prompt ('Введите кол-во очков у Максима за 2-ой раунд')
let Maksim3 = +prompt ('Введите кол-во очков у Максима за 3-ий раунд')
let Maksim = (Maksim1 + Maksim2 + Maksim3)/3
console.log(Maksim, 'Максим')

let Dima1 = +prompt ('Введите кол-во очков у Димы за 1-ый раунд')
let Dima2 = +prompt ('Введите кол-во очков у Димы за 2-ой раунд')
let Dima3 = +prompt ('Введите кол-во очков у Димы за 3-ий раунд')
let Dima = (Dima1 + Dima2 + Dima3)/3
console.log(Dima, 'Дима')

switch (true) {
    case(Sveta > Maksim && Sveta > Dima):
        console.log('Победила Света')
        break
    case(Maksim > Sveta && Maksim > Dima):
        console.log('Победил Максим')
        break
    case(Dima > Sveta && Dima > Maksim):
        console.log('Победил Дима')
        break
    case(Sveta == Maksim && Sveta == Dima && Maksim == Dima):
        console.log('Ну что-же, ничья у нас')
        break
}