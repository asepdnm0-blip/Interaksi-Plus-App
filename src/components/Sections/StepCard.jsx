import { motion } from 'framer-motion';

const StepCard = ({ number, title, icon: Icon, preview }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center group"
    >
      <div className="flex justify-between w-full mb-6">
        <span className="bg-primary-blue/10 text-primary-blue font-bold w-10 h-10 rounded-full flex items-center justify-center">
          {number}
        </span>
        <div className="bg-slate-50 p-3 rounded-2xl group-hover:bg-primary-blue group-hover:text-white transition-colors">
          <Icon size={24} />
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      
      <div className="w-full mt-4 bg-slate-50 rounded-xl overflow-hidden aspect-video relative flex items-center justify-center border border-slate-100">
        {preview}
      </div>
    </motion.div>
  );
};

export default StepCard;
