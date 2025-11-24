const About = () => {
  return (
    <> <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6 space-y-8">
    <div className="w-full max-w-lg bg-white shadow-md rounded-2xl p-6 text-center">
      <h2 className="text-2xl font-bold mb-3 text-blue-700">This is myself</h2>
      <p className="text-gray-700 leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam ut rerum, consectetur eaque aperiam quam ad minima deleniti non veniam minus animi. Architecto ratione eaque natus fuga quisquam laboriosam totam.</p>
    </div>
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* card About Myself */}
       <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8 text-center">
        
        {/* Area Foto + Data Diri */}
        <div className="border-2 border-grey-600 rounded-xl p-6 shadow-sm">
          <div className="flex flex-col items-center">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-600 shadow-md">
              <img
                src="/src/assets/Fryan Mongkau.jpg"
                alt="Profile"
                className="w-full h-full object-cover object-top scale-110"
              />
            </div>

            {/* Data Diri */}
            <h2 className="text-2xl font-bold text-blue-700 mt-4">
              Mongkau, Fryan Feris Iferson
            </h2>
            <p className="text-gray-600 mt-1">No. Regist: 12410420</p>
            <p className="text-gray-600">NIM: 105012410070</p>
            <p className="text-gray-600">Majoring: Information System</p>
            <p className="text-gray-600">Faculty: Computer Science</p>
          </div>
        </div>

        {/* About Myself */}
        <div className="mt-6 text-gray-700 leading-relaxed text-justify">
          <h3 className="text-xl font-semibold text-blue-600 mb-2 text-center">
            About Myself
          </h3>
          <p>
            This is me, my name is Fryan Mongkau. This photo was taken at Tolie Photo Studio.
            The original background was yellow, but I changed it to red using Remove.bg. I look quite serious here with my buzz cut hairstyle. That's me when I took a step forward in life,
            which was taking the exam to become a casis/capra. And
            Now I'm here, studying and developing as a student at the Faculty of Computer Science.
            <p>
              it means...
            </p>
          </p>
        </div>
      </div>
    </div>
  </div>
    </>
  );
};

export default About;
