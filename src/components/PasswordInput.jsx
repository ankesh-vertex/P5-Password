import { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const strength = password.length === 0
    ? 0
    : password.length < 5
      ? 1
      : password.length < 9
        ? 2
        : 3;

  const strengthText = ["Waiting", "Weak", "Good", "Strong"][strength];

  return (
    <section className="relative flex min-h-screen items-center justify-center px-5 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[32px] border border-[#665f53] bg-[#f4eedf] shadow-[0_25px_70px_rgba(0,0,0,0.35)] md:grid-cols-[0.85fr_1.15fr]">

        <div className="flex flex-col justify-between bg-[#353535] p-8 text-[#f4eedf] md:p-10">
          <div>
            <span className="inline-block rounded-full border border-[#777064] px-4 py-2 text-[10px] font-bold tracking-[3px] text-[#cfc3aa]">
              PRACTICAL 05
            </span>
            {/* <span className="inline-block rounded-full border border-[#777064] px-4 py-2 text-[10px] font-bold tracking-[3px] text-[#cfc3aa]">
              PRACTICAL 05
            </span> */}

            <h1 className="mt-8 text-4xl font-bold leading-tight">
              Show
              <br />
              <span className="text-[#cfc3aa]">Your Password.</span>
            </h1>

            <p className="mt-5 max-w-xs text-sm leading-6 text-[#aaa398]">
              A simple visibility control designed with a clean security
              interface.
            </p>
          </div>

          <div className="mt-12">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="uppercase tracking-[2px] text-[#aaa398]">
                Security Level
              </span>

              <span className="font-bold text-[#cfc3aa]">
                {strengthText}
              </span>
            </div>

            <div className="flex gap-2">
              {[1, 2, 3].map((level) => (
                <div
                  key={level}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    level <= strength
                      ? "bg-[#cfc3aa]"
                      : "bg-[#5b574f]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="p-7 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#8a8275]">
                Secure Entry
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#292929]">
                Password Input
              </h2>
            </div>

            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition ${
                showPassword
                  ? "bg-[#353535] text-[#f4eedf]"
                  : "bg-[#e3dac8] text-[#353535]"
              }`}
            >
              {showPassword ? "ON" : "••"}
            </div>
          </div>

          <label className="text-sm font-bold text-[#353535]">
            Enter Password
          </label>

          <div className="mt-3 flex items-center rounded-2xl border-2 border-[#d5c9b2] bg-[#fffaf0] p-1.5 transition-all focus-within:border-[#777064] focus-within:shadow-[0_0_0_4px_rgba(213,201,178,0.35)]">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[#292929] outline-none placeholder:text-[#aaa398]"
            />

            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="rounded-xl bg-[#353535] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#f4eedf] transition hover:bg-[#4a4a4a]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="mt-6 rounded-2xl bg-[#e9e0ce] p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#353535] text-lg text-[#f4eedf]">
                {showPassword ? "◉" : "●"}
              </div>

              <div>
                <p className="font-bold text-[#353535]">
                  {showPassword
                    ? "Password is visible"
                    : "Password is protected"}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#777064]">
                  {showPassword
                    ? "Hide it again when finished."
                    : "Your password is currently hidden."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-[#d5c9b2] pt-5">
            <span className="text-xs uppercase tracking-[2px] text-[#8a8275]">
              Visibility
            </span>

            <span className="rounded-full bg-[#353535] px-4 py-2 text-xs font-bold text-[#f4eedf]">
              {showPassword ? "VISIBLE" : "HIDDEN"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PasswordInput;