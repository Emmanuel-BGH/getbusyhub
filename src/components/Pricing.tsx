// import { motion } from 'framer-motion';
// import { HiSparkles, HiCheck } from 'react-icons/hi2';
// import { Button } from '@/components/ui/button';

// const pricingPlans = [
//   {
//     name: 'Starter',
//     price: '$10',
//     period: '/month',
//     billing: '(billed annually)',
//     features: [
//       'Subscription with levels',
//       'Advanced features included',
//       'Shared workspaces & tools',
//       'Premium versions functionality',
//       'Customizing the outputs',
//       'Priority customer support',
//     ],
//     popular: false,
//   },
//   {
//     name: 'Medium',
//     price: '$59',
//     period: '/month',
//     billing: '(billed annually)',
//     features: [
//       'Subscription with levels',
//       'Advanced features included',
//       'Shared workspaces & tools',
//       'Premium versions functionality',
//       'Customizing the outputs',
//       'Priority customer support',
//     ],
//     popular: true,
//   },
//   {
//     name: 'Business',
//     price: '$289',
//     period: '/month',
//     billing: '(billed annually)',
//     features: [
//       'Subscription with levels',
//       'Advanced features included',
//       'Shared workspaces & tools',
//       'Premium versions functionality',
//       'Customizing the outputs',
//       'Priority customer support',
//     ],
//     popular: false,
//   },
// ];

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6 },
//   },
// };

// const Pricing = () => {
//   return (
//     <section id="pricing" className="py-24 relative overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] blur-gradient-purple opacity-15" />
//       <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] blur-gradient-violet opacity-20 translate-x-1/3" />

//       <div className="container mx-auto px-4 relative z-10">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-center max-w-2xl mx-auto mb-16"
//         >
//           <div className="flex justify-center mb-4">
//             <div className="section-badge">
//               <HiSparkles className="w-4 h-4" />
//               <span>Get access</span>
//             </div>
//           </div>
//           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
//             Our Pricing Plan
//           </h2>
//           <p className="text-muted-foreground">
//             Our AI coding tool is designed to empower you with exceptional
//             coding capabilities, making the coding process more efficient,
//             accurate, and enjoyable.
//           </p>
//         </motion.div>

//         {/* Pricing Cards */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
//         >
//           {pricingPlans.map((plan, index) => (
//             <motion.div
//               key={index}
//               variants={itemVariants}
//               className={`pricing-card ${plan.popular ? 'pricing-card-featured' : ''}`}
//             >
//               {/* Blur Effects */}
//               <div className="absolute -top-20 -right-20 w-40 h-40 blur-gradient-purple opacity-30 rounded-full" />
//               <div className="absolute -bottom-20 -left-20 w-40 h-40 blur-gradient-violet opacity-20 rounded-full" />

//               <div className="relative z-10">
//                 {/* Plan Icon */}
//                 <div className="icon-box mb-6">
//                   <HiSparkles className="w-6 h-6 text-primary" />
//                 </div>

//                 {/* Plan Name */}
//                 <h3 className="text-lg font-semibold text-muted-foreground mb-4">
//                   {plan.name}
//                 </h3>

//                 {/* Price */}
//                 <div className="mb-6">
//                   <span className="text-4xl font-bold text-foreground">{plan.price}</span>
//                   <span className="text-muted-foreground">{plan.period}</span>
//                   <p className="text-sm text-muted-foreground mt-1">{plan.billing}</p>
//                 </div>

//                 {/* Features */}
//                 <ul className="space-y-4 mb-8">
//                   {plan.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-center gap-3">
//                       <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
//                         <HiCheck className="w-3 h-3 text-primary" />
//                       </div>
//                       <span className="text-muted-foreground text-sm">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* CTA Button */}
//                 <Button variant="pricing">
//                   Get the plan
//                 </Button>

//                 <p className="text-center text-sm text-muted-foreground mt-4">
//                   No extra hidden charge
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Pricing;
