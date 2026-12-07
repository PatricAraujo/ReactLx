import { Link } from "react-router-dom";


export default function CoursesList(){
    return<>
    <p>Lista de Cursos</p>
    <ul>
        <li><Link to={'/course-details/:sd'}>Software Developer</Link></li>
        <li><Link to={'/course-details/:da'}>Data Analyst</Link></li>
    </ul>
    </>
}