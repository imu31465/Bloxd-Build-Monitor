export const id = 664;
export const ids = [664];
export const modules = {
  57124: (ss, ws, Gs) => {
    function us() {
      return us = Object.assign ? Object.assign.bind() : function(ss) {
        for (var ws = 1; ws < arguments.length; ws++) {
          var Gs = arguments[ws];
          for (var us in Gs)({}).hasOwnProperty.call(Gs, us) && (ss[us] = Gs[us])
        }
        return ss
      }, us.apply(null, arguments)
    }
    Gs.d(ws, {
      b: () => Ps,
      e: () => Ks
    });
    var ns = !1;
    try {
      ns = "undefined" !== typeof localStorage
    } catch (qs) {}
    var cs = "undefined" !== typeof process,
      Es = ns && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || cs && {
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

    function Ks(ss, ws, Gs, ns, cs) {
      void 0 === ns && (ns = {});
      var Es = us({}, Zs(Gs), ns),
        Ks = function(ss, ws, Gs, ns, cs) {
          var Es = [].concat(ws),
            Ks = xs(ss, Gs, ns),
            bs = Ks.compilerHost,
            os = Ks.updateFile,
            Zs = Ks.deleteFile,
            Us = new Map,
            Ps = 0,
            qs = us({}, bs, {
              getProjectVersion: function() {
                return Ps.toString()
              },
              getCompilationSettings: function() {
                return Gs
              },
              getCustomTransformers: function() {
                return cs
              },
              getScriptFileNames: function() {
                return Es.slice()
              },
              getScriptSnapshot: function(ws) {
                var Gs = ss.readFile(ws);
                if (Gs && "string" === typeof Gs) return ns.ScriptSnapshot.fromString(Gs)
              },
              getScriptVersion: function(ss) {
                return Us.get(ss) || "0"
              },
              writeFile: ss.writeFile
            }),
            ks = {
              languageServiceHost: qs,
              updateFile: function(ss) {
                Ps++, Us.set(ss.fileName, Ps.toString()), Es.includes(ss.fileName) || Es.push(ss.fileName), os(ss)
              },
              deleteFile: function(ss) {
                Ps++, Us.set(ss.fileName, Ps.toString());
                var ws = Es.indexOf(ss.fileName); - 1 !== ws && Es.splice(ws, 1), Zs(ss)
              }
            };
          return ks
        }(ss, ws, Es, Gs, cs),
        bs = Ks.languageServiceHost,
        os = Ks.updateFile,
        Us = Ks.deleteFile,
        Ps = Gs.createLanguageService(bs),
        qs = Ps.getCompilerOptionsDiagnostics();
      if (qs.length) {
        var ks = xs(ss, ns, Gs);
        throw new Error(Gs.formatDiagnostics(qs, ks.compilerHost))
      }
      return {
        name: "vfs",
        sys: ss,
        languageService: Ps,
        getSourceFile: function(ss) {
          var ws;
          return null == (ws = Ps.getProgram()) ? void 0 : ws.getSourceFile(ss)
        },
        createFile: function(ss, ws) {
          os(Gs.createSourceFile(ss, ws, Es.target, !1))
        },
        updateFile: function(ss, ws, us) {
          var ns = Ps.getProgram().getSourceFile(ss);
          if (!ns) throw new Error("Did not find a source file for " + ss);
          var cs = ns.text,
            Es = null != us ? us : Gs.createTextSpan(0, cs.length),
            Ks = cs.slice(0, Es.start) + ws + cs.slice(Es.start + Es.length),
            bs = Gs.updateSourceFile(ns, Ks, {
              span: Es,
              newLength: ws.length
            });
          os(bs)
        },
        deleteFile: function(ss) {
          var ws = Ps.getProgram().getSourceFile(ss);
          ws && Us(ws)
        }
      }
    }

    function bs(ss) {
      throw new Error("Method '" + ss + "' is not implemented.")
    }

    function os(ss, ws) {
      return function() {
        for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        var cs = ws.apply(void 0, us),
          Ks = "string" === typeof cs ? cs.slice(0, 80) + "..." : cs;
        return Es.apply(void 0, ["> " + ss].concat(us)), Es("< " + Ks), cs
      }
    }
    var Zs = function(ss) {
        return us({}, ss.getDefaultCompilerOptions(), {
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
      Us = function(ss) {
        return ss.replace("/", "/lib.").toLowerCase()
      };

    function Ps(ss) {
      return {
        args: [],
        createDirectory: function() {
          return bs("createDirectory")
        },
        directoryExists: os("directoryExists", (function(ws) {
          return Array.from(ss.keys()).some((function(ss) {
            return ss.startsWith(ws)
          }))
        })),
        exit: function() {
          return bs("exit")
        },
        fileExists: os("fileExists", (function(ws) {
          return ss.has(ws) || ss.has(Us(ws))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return bs("getExecutingFilePath")
        },
        readDirectory: os("readDirectory", (function(ws) {
          return "/" === ws ? Array.from(ss.keys()) : []
        })),
        readFile: os("readFile", (function(ws) {
          var Gs;
          return null != (Gs = ss.get(ws)) ? Gs : ss.get(Us(ws))
        })),
        resolvePath: function(ss) {
          return ss
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return bs("write")
        },
        writeFile: function(ws, Gs) {
          ss.set(ws, Gs)
        },
        deleteFile: function(ws) {
          ss.delete(ws)
        }
      }
    }

    function xs(ss, ws, Gs) {
      var ns = new Map;
      return {
        compilerHost: us({}, ss, {
          getCanonicalFileName: function(ss) {
            return ss
          },
          getDefaultLibFileName: function() {
            return "/" + Gs.getDefaultLibFileName(ws)
          },
          getNewLine: function() {
            return ss.newLine
          },
          getSourceFile: function(us, cs) {
            var Es, Ks;
            return ns.get(us) || (Ks = Gs.createSourceFile(us, ss.readFile(us), null != (Es = null != cs ? cs : ws.target) ? Es : Zs(Gs).target, !1), ns.set(Ks.fileName, Ks), Ks)
          },
          useCaseSensitiveFileNames: function() {
            return ss.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(ws) {
          var Gs = ns.has(ws.fileName);
          return ss.writeFile(ws.fileName, ws.text), ns.set(ws.fileName, ws), Gs
        },
        deleteFile: function(ws) {
          var Gs = ns.has(ws.fileName);
          return ns.delete(ws.fileName), ss.deleteFile(ws.fileName), Gs
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);