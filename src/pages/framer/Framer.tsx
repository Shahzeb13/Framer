import s from './Framer.module.css'
import { motion } from "motion/react"
function Framerr(){
return (
    <div className={s.wrapper}>
 <motion.div className={s.box} initial={{y:100}}animate ={{y:500 , rotate:360} } transition={{delay:2 ,duration:10 ,repeat:Infinity ,ease:'anticipate'}}>
 
 
 </motion.div>


<motion.div className={s.circle} animate={{x:500 , rotate:190}}  transition={{delay:2,duration:10}}>
 
</motion.div>
    </div>

  
   
)
}

export default Framerr