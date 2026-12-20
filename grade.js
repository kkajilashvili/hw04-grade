// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;

if (score >= 91 && score <= 100) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const stat = score >= 51 ? "passed" : "not passed";
console.log(stat);

// switch - შეფასების ასოს მიხედვით
switch (grade) {
    case "A":
        console.log("შესანიშნავი");
        break;
        case "B":
            console.log("ძალიან კარგი");
            break;
            case "C":
                console.log("კარგი");
                break;
                case "D":
                    console.log("დამაკმაყოფილებელი");
                    break;
                    case "E":
                        console.log("გადალახა");
                        break;
                        case "F":
                            console.log("ვერ გადალახა");
                            break;
                            default:
                                console.log("შეფასების ზღვარს დაბლა");
                                break;
                            
}

console.log(grade);

