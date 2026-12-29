export const id = 366;
export const ids = [366];
export const modules = {
  55444: (kk, ek, Ck) => {
    function Xk() {
      return Xk = Object.assign ? Object.assign.bind() : function(kk) {
        for (var ek = 1; ek < arguments.length; ek++) {
          var Ck = arguments[ek];
          for (var Xk in Ck)({}).hasOwnProperty.call(Ck, Xk) && (kk[Xk] = Ck[Xk])
        }
        return kk
      }, Xk.apply(null, arguments)
    }
    Ck.d(ek, {
      d: () => uk,
      g: () => ik
    });
    var Sk = !1;
    try {
      Sk = "undefined" !== typeof localStorage
    } catch (Qk) {}
    var Tk = "undefined" !== typeof process,
      wk = Sk && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Tk && {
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

    function ik(kk, ek, Ck, Sk, Tk) {
      void 0 === Sk && (Sk = {});
      var wk = Xk({}, Yk(Ck), Sk),
        ik = function(kk, ek, Ck, Sk, Tk) {
          var wk = [].concat(ek),
            ik = Kk(kk, Ck, Sk),
            Gk = ik.compilerHost,
            Vk = ik.updateFile,
            Yk = ik.deleteFile,
            dk = new Map,
            uk = 0,
            Qk = Xk({}, Gk, {
              getProjectVersion: function() {
                return uk.toString()
              },
              getCompilationSettings: function() {
                return Ck
              },
              getCustomTransformers: function() {
                return Tk
              },
              getScriptFileNames: function() {
                return wk.slice()
              },
              getScriptSnapshot: function(ek) {
                var Ck = kk.readFile(ek);
                if (Ck && "string" === typeof Ck) return Sk.ScriptSnapshot.fromString(Ck)
              },
              getScriptVersion: function(kk) {
                return dk.get(kk) || "0"
              },
              writeFile: kk.writeFile
            }),
            Jk = {
              languageServiceHost: Qk,
              updateFile: function(kk) {
                uk++, dk.set(kk.fileName, uk.toString()), wk.includes(kk.fileName) || wk.push(kk.fileName), Vk(kk)
              },
              deleteFile: function(kk) {
                uk++, dk.set(kk.fileName, uk.toString());
                var ek = wk.indexOf(kk.fileName); - 1 !== ek && wk.splice(ek, 1), Yk(kk)
              }
            };
          return Jk
        }(kk, ek, wk, Ck, Tk),
        Gk = ik.languageServiceHost,
        Vk = ik.updateFile,
        dk = ik.deleteFile,
        uk = Ck.createLanguageService(Gk),
        Qk = uk.getCompilerOptionsDiagnostics();
      if (Qk.length) {
        var Jk = Kk(kk, Sk, Ck);
        throw new Error(Ck.formatDiagnostics(Qk, Jk.compilerHost))
      }
      return {
        name: "vfs",
        sys: kk,
        languageService: uk,
        getSourceFile: function(kk) {
          var ek;
          return null == (ek = uk.getProgram()) ? void 0 : ek.getSourceFile(kk)
        },
        createFile: function(kk, ek) {
          Vk(Ck.createSourceFile(kk, ek, wk.target, !1))
        },
        updateFile: function(kk, ek, Xk) {
          var Sk = uk.getProgram().getSourceFile(kk);
          if (!Sk) throw new Error("Did not find a source file for " + kk);
          var Tk = Sk.text,
            wk = null != Xk ? Xk : Ck.createTextSpan(0, Tk.length),
            ik = Tk.slice(0, wk.start) + ek + Tk.slice(wk.start + wk.length),
            Gk = Ck.updateSourceFile(Sk, ik, {
              span: wk,
              newLength: ek.length
            });
          Vk(Gk)
        },
        deleteFile: function(kk) {
          var ek = uk.getProgram().getSourceFile(kk);
          ek && dk(ek)
        }
      }
    }

    function Gk(kk) {
      throw new Error("Method '" + kk + "' is not implemented.")
    }

    function Vk(kk, ek) {
      return function() {
        for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        var Tk = ek.apply(void 0, Xk),
          ik = "string" === typeof Tk ? Tk.slice(0, 80) + "..." : Tk;
        return wk.apply(void 0, ["> " + kk].concat(Xk)), wk("< " + ik), Tk
      }
    }
    var Yk = function(kk) {
        return Xk({}, kk.getDefaultCompilerOptions(), {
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
      dk = function(kk) {
        return kk.replace("/", "/lib.").toLowerCase()
      };

    function uk(kk) {
      return {
        args: [],
        createDirectory: function() {
          return Gk("createDirectory")
        },
        directoryExists: Vk("directoryExists", (function(ek) {
          return Array.from(kk.keys()).some((function(kk) {
            return kk.startsWith(ek)
          }))
        })),
        exit: function() {
          return Gk("exit")
        },
        fileExists: Vk("fileExists", (function(ek) {
          return kk.has(ek) || kk.has(dk(ek))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Gk("getExecutingFilePath")
        },
        readDirectory: Vk("readDirectory", (function(ek) {
          return "/" === ek ? Array.from(kk.keys()) : []
        })),
        readFile: Vk("readFile", (function(ek) {
          var Ck;
          return null != (Ck = kk.get(ek)) ? Ck : kk.get(dk(ek))
        })),
        resolvePath: function(kk) {
          return kk
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Gk("write")
        },
        writeFile: function(ek, Ck) {
          kk.set(ek, Ck)
        },
        deleteFile: function(ek) {
          kk.delete(ek)
        }
      }
    }

    function Kk(kk, ek, Ck) {
      var Sk = new Map;
      return {
        compilerHost: Xk({}, kk, {
          getCanonicalFileName: function(kk) {
            return kk
          },
          getDefaultLibFileName: function() {
            return "/" + Ck.getDefaultLibFileName(ek)
          },
          getNewLine: function() {
            return kk.newLine
          },
          getSourceFile: function(Xk, Tk) {
            var wk, ik;
            return Sk.get(Xk) || (ik = Ck.createSourceFile(Xk, kk.readFile(Xk), null != (wk = null != Tk ? Tk : ek.target) ? wk : Yk(Ck).target, !1), Sk.set(ik.fileName, ik), ik)
          },
          useCaseSensitiveFileNames: function() {
            return kk.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ek) {
          var Ck = Sk.has(ek.fileName);
          return kk.writeFile(ek.fileName, ek.text), Sk.set(ek.fileName, ek), Ck
        },
        deleteFile: function(ek) {
          var Ck = Sk.has(ek.fileName);
          return Sk.delete(ek.fileName), kk.deleteFile(ek.fileName), Ck
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);