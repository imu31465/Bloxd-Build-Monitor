export const id = 372;
export const ids = [372];
export const modules = {
  55382: (kk, Rk, jk) => {
    function rk() {
      return rk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var Rk = 1; Rk < arguments.length; Rk++) {
          var jk = arguments[Rk];
          for (var rk in jk)({}).hasOwnProperty.call(jk, rk) && (kk[rk] = jk[rk])
        }
        return kk
      }, rk.apply(null, arguments)
    }
    jk.d(Rk, {
      d: () => Ck,
      e: () => Tk
    });
    var Yk = !1;
    try {
      Yk = "undefined" !== typeof localStorage
    } catch (Gk) {}
    var Qk = "undefined" !== typeof process,
      wk = Yk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Qk && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(kk) {
        return ""
      };

    function Tk(kk, Rk, jk, Yk, Qk) {
      void 0 === Yk && (Yk = {});
      var wk = rk({}, Uk(jk), Yk),
        Tk = function(kk, Rk, jk, Yk, Qk) {
          var wk = [].concat(Rk),
            Tk = Ek(kk, jk, Yk),
            ck = Tk.compilerHost,
            yk = Tk.updateFile,
            Uk = Tk.deleteFile,
            Ak = new Map,
            Ck = 0,
            Gk = rk({}, ck, {
              getProjectVersion: function() {
                return Ck.toString()
              },
              getCompilationSettings: function() {
                return jk
              },
              getCustomTransformers: function() {
                return Qk
              },
              getScriptFileNames: function() {
                return wk.slice()
              },
              getScriptSnapshot: function(Rk) {
                var jk = kk.readFile(Rk);
                if (jk && "string" === typeof jk) return Yk.ScriptSnapshot.fromString(jk)
              },
              getScriptVersion: function(kk) {
                return Ak.get(kk) || "0"
              },
              writeFile: kk.writeFile
            }),
            Lk = {
              languageServiceHost: Gk,
              updateFile: function(kk) {
                Ck++, Ak.set(kk.fileName, Ck.toString()), wk.includes(kk.fileName) || wk.push(kk.fileName), yk(kk)
              },
              deleteFile: function(kk) {
                Ck++, Ak.set(kk.fileName, Ck.toString());
                var Rk = wk.indexOf(kk.fileName); - 1 !== Rk && wk.splice(Rk, 1), Uk(kk)
              }
            };
          return Lk
        }(kk, Rk, wk, jk, Qk),
        ck = Tk.languageServiceHost,
        yk = Tk.updateFile,
        Ak = Tk.deleteFile,
        Ck = jk.createLanguageService(ck),
        Gk = Ck.getCompilerOptionsDiagnostics();
      if (Gk.length) {
        var Lk = Ek(kk, Yk, jk);
        throw new Error(jk.formatDiagnostics(Gk, Lk.compilerHost))
      }
      return {
        name: "vfs",
        sys: kk,
        languageService: Ck,
        getSourceFile: function(kk) {
          var Rk;
          return null == (Rk = Ck.getProgram()) ? void 0 : Rk.getSourceFile(kk)
        },
        createFile: function(kk, Rk) {
          yk(jk.createSourceFile(kk, Rk, wk.target, !1))
        },
        updateFile: function(kk, Rk, rk) {
          var Yk = Ck.getProgram().getSourceFile(kk);
          if (!Yk) throw new Error("Did not find a source file for " + kk);
          var Qk = Yk.text,
            wk = null != rk ? rk : jk.createTextSpan(0, Qk.length),
            Tk = Qk.slice(0, wk.start) + Rk + Qk.slice(wk.start + wk.length),
            ck = jk.updateSourceFile(Yk, Tk, {
              span: wk,
              newLength: Rk.length
            });
          yk(ck)
        },
        deleteFile: function(kk) {
          var Rk = Ck.getProgram().getSourceFile(kk);
          Rk && Ak(Rk)
        }
      }
    }

    function ck(kk) {
      throw new Error("Method '" + kk + "' is not implemented.")
    }

    function yk(kk, Rk) {
      return function() {
        for (var jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
        var Qk = Rk.apply(void 0, rk),
          Tk = "string" === typeof Qk ? Qk.slice(0, 80) + "..." : Qk;
        return wk.apply(void 0, ["> " + kk].concat(rk)), wk("< " + Tk), Qk
      }
    }
    var Uk = function(kk) {
        return rk({}, kk.getDefaultCompilerOptions(), {
          jsx: kk.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: kk.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, kk.versionMajorMinor && Number(kk.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: kk.ModuleResolutionKind.NodeJs
        })
      },
      Ak = function(kk) {
        return kk.replace("/", "/lib.").toLowerCase()
      };

    function Ck(kk) {
      return {
        args: [],
        createDirectory: function() {
          return ck("createDirectory")
        },
        directoryExists: yk("directoryExists", (function(Rk) {
          return Array.from(kk.keys()).some((function(kk) {
            return kk.startsWith(Rk)
          }))
        })),
        exit: function() {
          return ck("exit")
        },
        fileExists: yk("fileExists", (function(Rk) {
          return kk.has(Rk) || kk.has(Ak(Rk))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return ck("getExecutingFilePath")
        },
        readDirectory: yk("readDirectory", (function(Rk) {
          return "/" === Rk ? Array.from(kk.keys()) : []
        })),
        readFile: yk("readFile", (function(Rk) {
          var jk;
          return null != (jk = kk.get(Rk)) ? jk : kk.get(Ak(Rk))
        })),
        resolvePath: function(kk) {
          return kk
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return ck("write")
        },
        writeFile: function(Rk, jk) {
          kk.set(Rk, jk)
        },
        deleteFile: function(Rk) {
          kk.delete(Rk)
        }
      }
    }

    function Ek(kk, Rk, jk) {
      var Yk = new Map;
      return {
        compilerHost: rk({}, kk, {
          getCanonicalFileName: function(kk) {
            return kk
          },
          getDefaultLibFileName: function() {
            return "/" + jk.getDefaultLibFileName(Rk)
          },
          getNewLine: function() {
            return kk.newLine
          },
          getSourceFile: function(rk, Qk) {
            var wk, Tk;
            return Yk.get(rk) || (Tk = jk.createSourceFile(rk, kk.readFile(rk), null != (wk = null != Qk ? Qk : Rk.target) ? wk : Uk(jk).target, !1), Yk.set(Tk.fileName, Tk), Tk)
          },
          useCaseSensitiveFileNames: function() {
            return kk.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Rk) {
          var jk = Yk.has(Rk.fileName);
          return kk.writeFile(Rk.fileName, Rk.text), Yk.set(Rk.fileName, Rk), jk
        },
        deleteFile: function(Rk) {
          var jk = Yk.has(Rk.fileName);
          return Yk.delete(Rk.fileName), kk.deleteFile(Rk.fileName), jk
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);