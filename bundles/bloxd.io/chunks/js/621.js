export const id = 621;
export const ids = [621];
export const modules = {
  54227: (ss, Qs, fs) => {
    function Ts() {
      return Ts = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Qs = 1; Qs < arguments.length; Qs++) {
          var fs = arguments[Qs];
          for (var Ts in fs)({}).hasOwnProperty.call(fs, Ts) && (ss[Ts] = fs[Ts])
        }
        return ss
      }, Ts.apply(null, arguments)
    }
    fs.d(Qs, {
      b: () => as,
      d: () => ls
    });
    var ws = !1;
    try {
      ws = "undefined" !== typeof localStorage
    } catch (Os) {}
    var Ds = "undefined" !== typeof process,
      Ks = ws && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Ds && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ss) {
        return ""
      };

    function ls(ss, Qs, fs, ws, Ds) {
      void 0 === ws && (ws = {});
      var Ks = Ts({}, Us(fs), ws),
        ls = function(ss, Qs, fs, ws, Ds) {
          var Ks = [].concat(Qs),
            ls = Bs(ss, fs, ws),
            Fs = ls.compilerHost,
            vs = ls.updateFile,
            Us = ls.deleteFile,
            Hs = new Map,
            as = 0,
            Os = Ts({}, Fs, {
              getProjectVersion: function() {
                return as.toString()
              },
              getCompilationSettings: function() {
                return fs
              },
              getCustomTransformers: function() {
                return Ds
              },
              getScriptFileNames: function() {
                return Ks.slice()
              },
              getScriptSnapshot: function(Qs) {
                var fs = ss.readFile(Qs);
                if (fs && "string" === typeof fs) return ws.ScriptSnapshot.fromString(fs)
              },
              getScriptVersion: function(ss) {
                return Hs.get(ss) || "0"
              },
              writeFile: ss.writeFile
            }),
            As = {
              languageServiceHost: Os,
              updateFile: function(ss) {
                as++, Hs.set(ss.fileName, as.toString()), Ks.includes(ss.fileName) || Ks.push(ss.fileName), vs(ss)
              },
              deleteFile: function(ss) {
                as++, Hs.set(ss.fileName, as.toString());
                var Qs = Ks.indexOf(ss.fileName); - 1 !== Qs && Ks.splice(Qs, 1), Us(ss)
              }
            };
          return As
        }(ss, Qs, Ks, fs, Ds),
        Fs = ls.languageServiceHost,
        vs = ls.updateFile,
        Hs = ls.deleteFile,
        as = fs.createLanguageService(Fs),
        Os = as.getCompilerOptionsDiagnostics();
      if (Os.length) {
        var As = Bs(ss, ws, fs);
        throw new Error(fs.formatDiagnostics(Os, As.compilerHost))
      }
      return {
        name: "vfs",
        sys: ss,
        languageService: as,
        getSourceFile: function(ss) {
          var Qs;
          return null == (Qs = as.getProgram()) ? void 0 : Qs.getSourceFile(ss)
        },
        createFile: function(ss, Qs) {
          vs(fs.createSourceFile(ss, Qs, Ks.target, !1))
        },
        updateFile: function(ss, Qs, Ts) {
          var ws = as.getProgram().getSourceFile(ss);
          if (!ws) throw new Error("Did not find a source file for " + ss);
          var Ds = ws.text,
            Ks = null != Ts ? Ts : fs.createTextSpan(0, Ds.length),
            ls = Ds.slice(0, Ks.start) + Qs + Ds.slice(Ks.start + Ks.length),
            Fs = fs.updateSourceFile(ws, ls, {
              span: Ks,
              newLength: Qs.length
            });
          vs(Fs)
        },
        deleteFile: function(ss) {
          var Qs = as.getProgram().getSourceFile(ss);
          Qs && Hs(Qs)
        }
      }
    }

    function Fs(ss) {
      throw new Error("Method '" + ss + "' is not implemented.")
    }

    function vs(ss, Qs) {
      return function() {
        for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        var Ds = Qs.apply(void 0, Ts),
          ls = "string" === typeof Ds ? Ds.slice(0, 80) + "..." : Ds;
        return Ks.apply(void 0, ["> " + ss].concat(Ts)), Ks("< " + ls), Ds
      }
    }
    var Us = function(ss) {
        return Ts({}, ss.getDefaultCompilerOptions(), {
          jsx: ss.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ss.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ss.versionMajorMinor && Number(ss.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ss.ModuleResolutionKind.NodeJs
        })
      },
      Hs = function(ss) {
        return ss.replace("/", "/lib.").toLowerCase()
      };

    function as(ss) {
      return {
        args: [],
        createDirectory: function() {
          return Fs("createDirectory")
        },
        directoryExists: vs("directoryExists", (function(Qs) {
          return Array.from(ss.keys()).some((function(ss) {
            return ss.startsWith(Qs)
          }))
        })),
        exit: function() {
          return Fs("exit")
        },
        fileExists: vs("fileExists", (function(Qs) {
          return ss.has(Qs) || ss.has(Hs(Qs))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Fs("getExecutingFilePath")
        },
        readDirectory: vs("readDirectory", (function(Qs) {
          return "/" === Qs ? Array.from(ss.keys()) : []
        })),
        readFile: vs("readFile", (function(Qs) {
          var fs;
          return null != (fs = ss.get(Qs)) ? fs : ss.get(Hs(Qs))
        })),
        resolvePath: function(ss) {
          return ss
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Fs("write")
        },
        writeFile: function(Qs, fs) {
          ss.set(Qs, fs)
        },
        deleteFile: function(Qs) {
          ss.delete(Qs)
        }
      }
    }

    function Bs(ss, Qs, fs) {
      var ws = new Map;
      return {
        compilerHost: Ts({}, ss, {
          getCanonicalFileName: function(ss) {
            return ss
          },
          getDefaultLibFileName: function() {
            return "/" + fs.getDefaultLibFileName(Qs)
          },
          getNewLine: function() {
            return ss.newLine
          },
          getSourceFile: function(Ts, Ds) {
            var Ks, ls;
            return ws.get(Ts) || (ls = fs.createSourceFile(Ts, ss.readFile(Ts), null != (Ks = null != Ds ? Ds : Qs.target) ? Ks : Us(fs).target, !1), ws.set(ls.fileName, ls), ls)
          },
          useCaseSensitiveFileNames: function() {
            return ss.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Qs) {
          var fs = ws.has(Qs.fileName);
          return ss.writeFile(Qs.fileName, Qs.text), ws.set(Qs.fileName, Qs), fs
        },
        deleteFile: function(Qs) {
          var fs = ws.has(Qs.fileName);
          return ws.delete(Qs.fileName), ss.deleteFile(Qs.fileName), fs
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);