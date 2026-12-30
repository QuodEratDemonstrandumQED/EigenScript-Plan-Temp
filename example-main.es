import stdmath,        ~// Advanced math
       stdout, stdin,  ~// I/O
       stdalias        ~// 'alias' kw, and default aliases (ex: str)
       stdbin          ~// Binary operations
       stdflags        ~// Flags and flagsets
~/*
    You can replace the import block above with:
        import stdlib
    to import all of the standard libary based on which parts you
    actually use in your code, though the compile time will be longer.
*/~


flagset SysEnv {
    ~/* bit8 data
    SysEnv.Default() {
        data = 0
    }
    SysEnv(bit8 val) {
        data = val
    }
    SetFlags(flag f) {
        data = data | f
    }
    RemoveFlags(flag f) {
        data = data & !f
    } */~
    ~// the commented-out parts above will be handled by the stdflags library
    data(bit8) = [
        Linux,
        Windows,
        x86,
        ARM,
        AMD,
        NVIDIA
    ]
}


SysEnv EnvFlags

executable main {
    entrypoint @ (EFLAG.OS.Linux | EFLAG.CPU.x86 | EFLAG.GPU.AMD) (str[-] args) -> EnvFlags {
        ~/*
            The entrypoint of the generated main executable designated
            for Linux using an x86 CPU and an AMD GPU.
        */~
    }
    entrypoint @ (EFLAG.OS.Linux | EFLAG.CPU.x86 | EFLAG.GPU.NVIDIA) (str[-] args) -> EnvFlags {
        ~/*
            The entrypoint of the generated main executable designated
            for Linux using an x86 CPU and an NVIDIA GPU.
        */~
    }
    entrypoint @ (EFLAG.OS.Windows | EFLAG.CPU.x86 | EFLAG.GPU.AMD) (str[-] args) -> EnvFlags {
        ~/*
            The entrypoint of the generated main executable designated
            for Windows using an x86 CPU and an AMD GPU.
        */~
    }
    entrypoint @ (EFLAG.OS.Windows | EFLAG.CPU.x86 | EFLAG.GPU.NVIDIA) (str[-] args) -> EnvFlags {
        ~/*
            The entrypoint of the generated main executable designated
            for Windows using an x86 CPU and an NVIDIA GPU.
        */~
    }
}
