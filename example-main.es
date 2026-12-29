import stdmath,        ~// Advanced math
       stdout, stdin,  ~// I/O
       stdalias        ~// 'alias' kw, and default aliases (ex: str)
~/*
    You can replace the import block above with:
        import stdlib
    to import all of the standard libary based on which parts you
    actually use in your code, though the compile time will be longer.
*/~


executable main {
    entrypoint <EFLAG.OS.Windows|EFLAG.CPU.ARM|EFLAG.GPU.AMD> (str[-] args) {
        ~/*
            The entrypoint of the generated main executable designated
            for an ARM CPU and an AMD GPU.
        */~
    }
    entrypoint <EFLAG.OS.Windows|EFLAG.CPU.x86|EFLAG.GPU.AMD> (str[-] args) {
        ~/*
            The entrypoint of the generated main executable designated
            for an x86 CPU and an AMD GPU.
        */~
    }
}