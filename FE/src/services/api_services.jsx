const getStudents = async () => {
    try {
        const res = await fetch("http://localhost:3200/students");
        const data = await res.json();
        setStudents(data);
    } catch (err) {
        console.error(err);
    }
};


const addStudent = async () => {

    await fetch("http://localhost:3200/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            age: Number(age),
            city
        })
    });

    getStudents();

    setName("");
    setAge("");
    setCity("");
}

const deleteStudent = async (id) => {

    await fetch(`http://localhost:3200/students/${id}`, {
        method: "DELETE"
    });

    getStudents();

}

const editStudent = (student) => {

    setEditId(student._id);
    setName(student.name);
    setAge(student.age);
    setCity(student.city);

}

const updateStudent = async () => {

    await fetch(`http://localhost:3200/students/${editId}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            age: Number(age),
            city
        })

    });

    setEditId(null);

    setName("");
    setAge("");
    setCity("");

    getStudents();

}

