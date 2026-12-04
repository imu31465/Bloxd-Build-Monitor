export const id = 651;
export const ids = [651];
export const modules = {
  56139: (ss, ds, xs) => {
    function fs() {
      return fs = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ds = 1; ds < arguments.length; ds++) {
          var xs = arguments[ds];
          for (var fs in xs)({}).hasOwnProperty.call(xs, fs) && (ss[fs] = xs[fs])
        }
        return ss
      }, fs.apply(null, arguments)
    }
    xs.d(ds, {
      e: () => Ks,
      i: () => Xs
    });
    var Bs = !1;
    try {
      Bs = "undefined" !== typeof localStorage
    } catch (Ls) {}
    var Gs = "undefined" !== typeof process,
      Ys = Bs && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Gs && {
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

    function Xs(ss, ds, xs, Bs, Gs) {
      void 0 === Bs && (Bs = {});
      var Ys = fs({}, qs(xs), Bs),
        Xs = function(ss, ds, xs, Bs, Gs) {
          var Ys = [].concat(ds),
            Xs = ws(ss, xs, Bs),
            rs = Xs.compilerHost,
            Es = Xs.updateFile,
            qs = Xs.deleteFile,
            Ns = new Map,
            Ks = 0,
            Ls = fs({}, rs, {
              getProjectVersion: function() {
                return Ks.toString()
              },
              getCompilationSettings: function() {
                return xs
              },
              getCustomTransformers: function() {
                return Gs
              },
              getScriptFileNames: function() {
                return Ys.slice()
              },
              getScriptSnapshot: function(ds) {
                var xs = ss.readFile(ds);
                if (xs && "string" === typeof xs) return Bs.ScriptSnapshot.fromString(xs)
              },
              getScriptVersion: function(ss) {
                return Ns.get(ss) || "0"
              },
              writeFile: ss.writeFile
            }),
            Vs = {
              languageServiceHost: Ls,
              updateFile: function(ss) {
                Ks++, Ns.set(ss.fileName, Ks.toString()), Ys.includes(ss.fileName) || Ys.push(ss.fileName), Es(ss)
              },
              deleteFile: function(ss) {
                Ks++, Ns.set(ss.fileName, Ks.toString());
                var ds = Ys.indexOf(ss.fileName); - 1 !== ds && Ys.splice(ds, 1), qs(ss)
              }
            };
          return Vs
        }(ss, ds, Ys, xs, Gs),
        rs = Xs.languageServiceHost,
        Es = Xs.updateFile,
        Ns = Xs.deleteFile,
        Ks = xs.createLanguageService(rs),
        Ls = Ks.getCompilerOptionsDiagnostics();
      if (Ls.length) {
        var Vs = ws(ss, Bs, xs);
        throw new Error(xs.formatDiagnostics(Ls, Vs.compilerHost))
      }
      return {
        name: "vfs",
        sys: ss,
        languageService: Ks,
        getSourceFile: function(ss) {
          var ds;
          return null == (ds = Ks.getProgram()) ? void 0 : ds.getSourceFile(ss)
        },
        createFile: function(ss, ds) {
          Es(xs.createSourceFile(ss, ds, Ys.target, !1))
        },
        updateFile: function(ss, ds, fs) {
          var Bs = Ks.getProgram().getSourceFile(ss);
          if (!Bs) throw new Error("Did not find a source file for " + ss);
          var Gs = Bs.text,
            Ys = null != fs ? fs : xs.createTextSpan(0, Gs.length),
            Xs = Gs.slice(0, Ys.start) + ds + Gs.slice(Ys.start + Ys.length),
            rs = xs.updateSourceFile(Bs, Xs, {
              span: Ys,
              newLength: ds.length
            });
          Es(rs)
        },
        deleteFile: function(ss) {
          var ds = Ks.getProgram().getSourceFile(ss);
          ds && Ns(ds)
        }
      }
    }

    function rs(ss) {
      throw new Error("Method '" + ss + "' is not implemented.")
    }

    function Es(ss, ds) {
      return function() {
        for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
        var Gs = ds.apply(void 0, fs),
          Xs = "string" === typeof Gs ? Gs.slice(0, 80) + "..." : Gs;
        return Ys.apply(void 0, ["> " + ss].concat(fs)), Ys("< " + Xs), Gs
      }
    }
    var qs = function(ss) {
        return fs({}, ss.getDefaultCompilerOptions(), {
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
      Ns = function(ss) {
        return ss.replace("/", "/lib.").toLowerCase()
      };

    function Ks(ss) {
      return {
        args: [],
        createDirectory: function() {
          return rs("createDirectory")
        },
        directoryExists: Es("directoryExists", (function(ds) {
          return Array.from(ss.keys()).some((function(ss) {
            return ss.startsWith(ds)
          }))
        })),
        exit: function() {
          return rs("exit")
        },
        fileExists: Es("fileExists", (function(ds) {
          return ss.has(ds) || ss.has(Ns(ds))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return rs("getExecutingFilePath")
        },
        readDirectory: Es("readDirectory", (function(ds) {
          return "/" === ds ? Array.from(ss.keys()) : []
        })),
        readFile: Es("readFile", (function(ds) {
          var xs;
          return null != (xs = ss.get(ds)) ? xs : ss.get(Ns(ds))
        })),
        resolvePath: function(ss) {
          return ss
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return rs("write")
        },
        writeFile: function(ds, xs) {
          ss.set(ds, xs)
        },
        deleteFile: function(ds) {
          ss.delete(ds)
        }
      }
    }

    function ws(ss, ds, xs) {
      var Bs = new Map;
      return {
        compilerHost: fs({}, ss, {
          getCanonicalFileName: function(ss) {
            return ss
          },
          getDefaultLibFileName: function() {
            return "/" + xs.getDefaultLibFileName(ds)
          },
          getNewLine: function() {
            return ss.newLine
          },
          getSourceFile: function(fs, Gs) {
            var Ys, Xs;
            return Bs.get(fs) || (Xs = xs.createSourceFile(fs, ss.readFile(fs), null != (Ys = null != Gs ? Gs : ds.target) ? Ys : qs(xs).target, !1), Bs.set(Xs.fileName, Xs), Xs)
          },
          useCaseSensitiveFileNames: function() {
            return ss.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ds) {
          var xs = Bs.has(ds.fileName);
          return ss.writeFile(ds.fileName, ds.text), Bs.set(ds.fileName, ds), xs
        },
        deleteFile: function(ds) {
          var xs = Bs.has(ds.fileName);
          return Bs.delete(ds.fileName), ss.deleteFile(ds.fileName), xs
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);