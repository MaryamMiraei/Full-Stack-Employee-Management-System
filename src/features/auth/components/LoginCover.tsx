const LoginCover = () => {
  return (
    <div
      className="hidden md:flex w-1/2 min-h-screen bg-indigo-950 border-r border-slate-200"
      dir="ltr"
    >
      <div className="flex flex-col items-start justify-center p-12 lg:p-20">
        <h1 className="text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">
          Employee Management System
        </h1>

        <p className="text-slate-400 text-lg max-w-md leading-relaxed">
          Streamline your workforce operations, track attendance, manage
          payroll, and empower your team securely.
        </p>
      </div>
    </div>
  );
};

export default LoginCover;
