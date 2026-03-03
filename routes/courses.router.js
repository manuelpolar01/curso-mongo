import { Router } from 'express';
import { Curso } from '../config/models/Curso.model.js';
import { User } from '../config/models/User.model.js';


const router = Router();

// Obtener todos los cursos
router.get('/', async (req, res) => {

    const cursos = await Curso.find();
    res.json(cursos);

});
router.post('/',async (req,res) => {
  try {
    const newCourse =await Curso.create(req.body);
    res.status(201).json(newCourse)

  } catch (error) {
    res.status(400).json({error:error.message})
  }
  })

  router.post('/:courseId/inscription/:studentId',async (req,res) => {
    try {
      const course = await Curso.findById(req.params.courseId)
      const student = await User.findById(req.params.studentId)
    if(!course || !student){
      return res.status(404).json({error:"curso o alumno no encontrado"})
    }
    //validar que el alumno no este inscripto previamente
    if(course.students.includes(student._id)){
      return res.status(400).json({error:`el alumno ${student.name} ya ha sido inscripto en el curso ${course.title}`})
   }
      course.students.push(student._id);
      await course.save();

      res.status(202).json({message:`alumno ${student.name} fue inscrito en el curso ${course.title}`})
      
    } catch (error) {
      res.status(500).json({error:error.message})
    }
    
  });

router.delete('/:courseId/inscription/:studentId', async (req, res) => {
  try {
    const course = await Curso.findById(req.params.courseId);
    const student = await User.findById(req.params.studentId);

    if (!course || !student) {
      return res.status(404).json({ error: "curso o alumno no encontrado" });
    }

    course.students = course.students.filter(
      (id) => id.toString() !== req.params.studentId
    );

    await course.save();

    res.status(202).json({
      message: `alumno ${student.name} eliminado del curso ${course.title}`
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
router.delete('/:courseId', async (req, res) => {
  try {
    const course = await Curso.findByIdAndDelete(req.params.courseId);
   if (!course) {
      return res.status(404).json({ error: "curso o alumno no encontrado" });
    }
     res.status(204).json();

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
