export const id = 650;
export const ids = [650];
export const modules = {
  56155: (ss, Ms, qs) => {
    function Ps() {
      return Ps = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Ms = 1; Ms < arguments.length; Ms++) {
          var qs = arguments[Ms];
          for (var Ps in qs)({}).hasOwnProperty.call(qs, Ps) && (ss[Ps] = qs[Ps])
        }
        return ss
      }, Ps.apply(null, arguments)
    }
    qs.d(Ms, {
      d: () => ds,
      e: () => gs
    });
    var as = !1;
    try {
      as = "undefined" !== typeof localStorage
    } catch (Bs) {}
    var Ys = "undefined" !== typeof process,
      bs = as && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Ys && {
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

    function gs(ss, Ms, qs, as, Ys) {
      void 0 === as && (as = {});
      var bs = Ps({}, zs(qs), as),
        gs = function(ss, Ms, qs, as, Ys) {
          var bs = [].concat(Ms),
            gs = os(ss, qs, as),
            vs = gs.compilerHost,
            Fs = gs.updateFile,
            zs = gs.deleteFile,
            Xs = new Map,
            ds = 0,
            Bs = Ps({}, vs, {
              getProjectVersion: function() {
                return ds.toString()
              },
              getCompilationSettings: function() {
                return qs
              },
              getCustomTransformers: function() {
                return Ys
              },
              getScriptFileNames: function() {
                return bs.slice()
              },
              getScriptSnapshot: function(Ms) {
                var qs = ss.readFile(Ms);
                if (qs && "string" === typeof qs) return as.ScriptSnapshot.fromString(qs)
              },
              getScriptVersion: function(ss) {
                return Xs.get(ss) || "0"
              },
              writeFile: ss.writeFile
            }),
            Os = {
              languageServiceHost: Bs,
              updateFile: function(ss) {
                ds++, Xs.set(ss.fileName, ds.toString()), bs.includes(ss.fileName) || bs.push(ss.fileName), Fs(ss)
              },
              deleteFile: function(ss) {
                ds++, Xs.set(ss.fileName, ds.toString());
                var Ms = bs.indexOf(ss.fileName); - 1 !== Ms && bs.splice(Ms, 1), zs(ss)
              }
            };
          return Os
        }(ss, Ms, bs, qs, Ys),
        vs = gs.languageServiceHost,
        Fs = gs.updateFile,
        Xs = gs.deleteFile,
        ds = qs.createLanguageService(vs),
        Bs = ds.getCompilerOptionsDiagnostics();
      if (Bs.length) {
        var Os = os(ss, as, qs);
        throw new Error(qs.formatDiagnostics(Bs, Os.compilerHost))
      }
      return {
        name: "vfs",
        sys: ss,
        languageService: ds,
        getSourceFile: function(ss) {
          var Ms;
          return null == (Ms = ds.getProgram()) ? void 0 : Ms.getSourceFile(ss)
        },
        createFile: function(ss, Ms) {
          Fs(qs.createSourceFile(ss, Ms, bs.target, !1))
        },
        updateFile: function(ss, Ms, Ps) {
          var as = ds.getProgram().getSourceFile(ss);
          if (!as) throw new Error("Did not find a source file for " + ss);
          var Ys = as.text,
            bs = null != Ps ? Ps : qs.createTextSpan(0, Ys.length),
            gs = Ys.slice(0, bs.start) + Ms + Ys.slice(bs.start + bs.length),
            vs = qs.updateSourceFile(as, gs, {
              span: bs,
              newLength: Ms.length
            });
          Fs(vs)
        },
        deleteFile: function(ss) {
          var Ms = ds.getProgram().getSourceFile(ss);
          Ms && Xs(Ms)
        }
      }
    }

    function vs(ss) {
      throw new Error("Method '" + ss + "' is not implemented.")
    }

    function Fs(ss, Ms) {
      return function() {
        for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
        var Ys = Ms.apply(void 0, Ps),
          gs = "string" === typeof Ys ? Ys.slice(0, 80) + "..." : Ys;
        return bs.apply(void 0, ["> " + ss].concat(Ps)), bs("< " + gs), Ys
      }
    }
    var zs = function(ss) {
        return Ps({}, ss.getDefaultCompilerOptions(), {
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
      Xs = function(ss) {
        return ss.replace("/", "/lib.").toLowerCase()
      };

    function ds(ss) {
      return {
        args: [],
        createDirectory: function() {
          return vs("createDirectory")
        },
        directoryExists: Fs("directoryExists", (function(Ms) {
          return Array.from(ss.keys()).some((function(ss) {
            return ss.startsWith(Ms)
          }))
        })),
        exit: function() {
          return vs("exit")
        },
        fileExists: Fs("fileExists", (function(Ms) {
          return ss.has(Ms) || ss.has(Xs(Ms))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return vs("getExecutingFilePath")
        },
        readDirectory: Fs("readDirectory", (function(Ms) {
          return "/" === Ms ? Array.from(ss.keys()) : []
        })),
        readFile: Fs("readFile", (function(Ms) {
          var qs;
          return null != (qs = ss.get(Ms)) ? qs : ss.get(Xs(Ms))
        })),
        resolvePath: function(ss) {
          return ss
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return vs("write")
        },
        writeFile: function(Ms, qs) {
          ss.set(Ms, qs)
        },
        deleteFile: function(Ms) {
          ss.delete(Ms)
        }
      }
    }

    function os(ss, Ms, qs) {
      var as = new Map;
      return {
        compilerHost: Ps({}, ss, {
          getCanonicalFileName: function(ss) {
            return ss
          },
          getDefaultLibFileName: function() {
            return "/" + qs.getDefaultLibFileName(Ms)
          },
          getNewLine: function() {
            return ss.newLine
          },
          getSourceFile: function(Ps, Ys) {
            var bs, gs;
            return as.get(Ps) || (gs = qs.createSourceFile(Ps, ss.readFile(Ps), null != (bs = null != Ys ? Ys : Ms.target) ? bs : zs(qs).target, !1), as.set(gs.fileName, gs), gs)
          },
          useCaseSensitiveFileNames: function() {
            return ss.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Ms) {
          var qs = as.has(Ms.fileName);
          return ss.writeFile(Ms.fileName, Ms.text), as.set(Ms.fileName, Ms), qs
        },
        deleteFile: function(Ms) {
          var qs = as.has(Ms.fileName);
          return as.delete(Ms.fileName), ss.deleteFile(Ms.fileName), qs
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);