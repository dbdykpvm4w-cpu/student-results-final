class Student {
  #grade1;
  #grade2;
  #grade3;
  #attendance;
  
  constructor(name, g1, g2, g3, attendance) {
    if (!name || name.trim() === "") {
      throw new Error("يرجى إدخال اسم الطالب");
    }
    this.name = name;
    this.grade1 = g1;
    this.grade2 = g2;
    this.grade3 = g3;
    this.attendance = attendance;
  }
  
  #checkValue(val, label) {
    if (val === "" || val === null || isNaN(val)) {
      throw new Error("حقل " + label + " لا يمكن أن يكون فارغاً");
    }
    let num = Number(val);
    if (num < 0 || num > 100) {
      throw new Error("قيمة " + label + " يجب أن تكون بين 0 و 100");
    }
    return num;
  }
  
  set grade1(val) { this.#grade1 = this.#checkValue(val, "المادة 1"); }
  get grade1() { return this.#grade1; }
  
  set grade2(val) { this.#grade2 = this.#checkValue(val, "المادة 2"); }
  get grade2() { return this.#grade2; }
  
  set grade3(val) { this.#grade3 = this.#checkValue(val, "المادة 3"); }
  get grade3() { return this.#grade3; }
  
  set attendance(val) { this.#attendance = this.#checkValue(val, "الحضور"); }
  get attendance() { return this.#attendance; }
  
  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}
const studentsList = [];

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

addStudentBtn.onclick = function() {
  try {
    errorBox.classList.add("d-none");
    
    const newStudent = new Student(
      studentName.value,
      grade1.value,
      grade2.value,
      grade3.value,
      attendance.value
    );
    
    studentsList.push(newStudent);
    
    studentsListBox.innerHTML += `<p>• ${newStudent.name} - المتوسط: ${newStudent.getAverage().toFixed(2)}</p>`;
    
    studentName.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendance.value = "";
    
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};
mercyBtn.onclick = function() {
  // 1. Filter: استخراج الطلاب الذين يقع متوسطهم بين 40 و 49
  const eligibleStudents = studentsList.filter(function(student) {
    let avg = student.getAverage();
    return avg >= 40 && avg <= 49;
  });
  
  if (eligibleStudents.length === 0) {
    reportBox.innerHTML = "<p>لا يوجد طلاب متعثرون يستحقون الرأفة (بين 40 و 49).</p>";
    return;
  }
  
  // 2. Map: إضافة 5 درجات رأفة لمتوسط كل طالب تم استخراجه
  const updatedStudents = eligibleStudents.map(function(student) {
    let oldAvg = student.getAverage();
    let newAvg = oldAvg + 5;
    return {
      name: student.name,
      oldAvg: oldAvg.toFixed(2),
      newAvg: newAvg.toFixed(2)
    };
  });
  
  // 3. Reduce: حساب المتوسط العام للطلاب المتعثرين بعد الرأفة
  const totalNewAvg = updatedStudents.reduce(function(sum, item) {
    return sum + Number(item.newAvg);
  }, 0);
  const overallAvgAfterMercy = (totalNewAvg / updatedStudents.length).toFixed(2);
  
  // عرض التقرير النهائي باستخدام Template Literals
  let details = updatedStudents.map(function(st) {
    return `<li>${st.name}: قبل الرأفة (${st.oldAvg}) ⬅️ بعد الرأفة (${st.newAvg})</li>`;
  }).join("");
  
  reportBox.innerHTML = `
    <h5>التقرير النهائي للجنة الرأفة</h5>
    <p><strong>عدد الطلاب المتعثرين:</strong> ${updatedStudents.length} طلاب</p>

    <ul>${details}</ul>
    <p><strong>المتوسط العام للطلاب المتعثرين بعد الرأفة:</strong> ${overallAvgAfterMercy}</p>
  `;
};
