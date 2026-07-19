function Header() {
  return (

    <header className="bg-white shadow h-16 flex items-center justify-between px-6">

      <h2 className="font-semibold text-lg">
        Dashboard
      </h2>

      <div className="flex items-center gap-3">

        <div className="text-right">

          <div className="font-semibold">
            Admin
          </div>

          <div className="text-sm text-gray-500">
            Selamat datang
          </div>

        </div>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">

          A

        </div>

      </div>

    </header>

  );
}

export default Header;