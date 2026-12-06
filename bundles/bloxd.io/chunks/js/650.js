export const id = 650;
export const ids = [650];
export const modules = {
  56113: (ss, Cs, ts) => {
    function ks() {
      return ks = Object.assign ? Object.assign.bind() : function(ss) {
        for (var Cs = 1; Cs < arguments.length; Cs++) {
          var ts = arguments[Cs];
          for (var ks in ts)({}).hasOwnProperty.call(ts, ks) && (ss[ks] = ts[ks])
        }
        return ss
      }, ks.apply(null, arguments)
    }
    ts.d(Cs, {
      c: () => Ds,
      g: () => Os
    });
    var os = !1;
    try {
      os = "undefined" !== typeof localStorage
    } catch (fs) {}
    var Es = "undefined" !== typeof process,
      Ps = os && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Es && {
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

    function Os(ss, Cs, ts, os, Es) {
      void 0 === os && (os = {});
      var Ps = ks({}, ps(ts), os),
        Os = function(ss, Cs, ts, os, Es) {
          var Ps = [].concat(Cs),
            Os = qs(ss, ts, os),
            zs = Os.compilerHost,
            hs = Os.updateFile,
            ps = Os.deleteFile,
            xs = new Map,
            Ds = 0,
            fs = ks({}, zs, {
              getProjectVersion: function() {
                return Ds.toString()
              },
              getCompilationSettings: function() {
                return ts
              },
              getCustomTransformers: function() {
                return Es
              },
              getScriptFileNames: function() {
                return Ps.slice()
              },
              getScriptSnapshot: function(Cs) {
                var ts = ss.readFile(Cs);
                if (ts && "string" === typeof ts) return os.ScriptSnapshot.fromString(ts)
              },
              getScriptVersion: function(ss) {
                return xs.get(ss) || "0"
              },
              writeFile: ss.writeFile
            }),
            Hs = {
              languageServiceHost: fs,
              updateFile: function(ss) {
                Ds++, xs.set(ss.fileName, Ds.toString()), Ps.includes(ss.fileName) || Ps.push(ss.fileName), hs(ss)
              },
              deleteFile: function(ss) {
                Ds++, xs.set(ss.fileName, Ds.toString());
                var Cs = Ps.indexOf(ss.fileName); - 1 !== Cs && Ps.splice(Cs, 1), ps(ss)
              }
            };
          return Hs
        }(ss, Cs, Ps, ts, Es),
        zs = Os.languageServiceHost,
        hs = Os.updateFile,
        xs = Os.deleteFile,
        Ds = ts.createLanguageService(zs),
        fs = Ds.getCompilerOptionsDiagnostics();
      if (fs.length) {
        var Hs = qs(ss, os, ts);
        throw new Error(ts.formatDiagnostics(fs, Hs.compilerHost))
      }
      return {
        name: "vfs",
        sys: ss,
        languageService: Ds,
        getSourceFile: function(ss) {
          var Cs;
          return null == (Cs = Ds.getProgram()) ? void 0 : Cs.getSourceFile(ss)
        },
        createFile: function(ss, Cs) {
          hs(ts.createSourceFile(ss, Cs, Ps.target, !1))
        },
        updateFile: function(ss, Cs, ks) {
          var os = Ds.getProgram().getSourceFile(ss);
          if (!os) throw new Error("Did not find a source file for " + ss);
          var Es = os.text,
            Ps = null != ks ? ks : ts.createTextSpan(0, Es.length),
            Os = Es.slice(0, Ps.start) + Cs + Es.slice(Ps.start + Ps.length),
            zs = ts.updateSourceFile(os, Os, {
              span: Ps,
              newLength: Cs.length
            });
          hs(zs)
        },
        deleteFile: function(ss) {
          var Cs = Ds.getProgram().getSourceFile(ss);
          Cs && xs(Cs)
        }
      }
    }

    function zs(ss) {
      throw new Error("Method '" + ss + "' is not implemented.")
    }

    function hs(ss, Cs) {
      return function() {
        for (var ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
        var Es = Cs.apply(void 0, ks),
          Os = "string" === typeof Es ? Es.slice(0, 80) + "..." : Es;
        return Ps.apply(void 0, ["> " + ss].concat(ks)), Ps("< " + Os), Es
      }
    }
    var ps = function(ss) {
        return ks({}, ss.getDefaultCompilerOptions(), {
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
      xs = function(ss) {
        return ss.replace("/", "/lib.").toLowerCase()
      };

    function Ds(ss) {
      return {
        args: [],
        createDirectory: function() {
          return zs("createDirectory")
        },
        directoryExists: hs("directoryExists", (function(Cs) {
          return Array.from(ss.keys()).some((function(ss) {
            return ss.startsWith(Cs)
          }))
        })),
        exit: function() {
          return zs("exit")
        },
        fileExists: hs("fileExists", (function(Cs) {
          return ss.has(Cs) || ss.has(xs(Cs))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return zs("getExecutingFilePath")
        },
        readDirectory: hs("readDirectory", (function(Cs) {
          return "/" === Cs ? Array.from(ss.keys()) : []
        })),
        readFile: hs("readFile", (function(Cs) {
          var ts;
          return null != (ts = ss.get(Cs)) ? ts : ss.get(xs(Cs))
        })),
        resolvePath: function(ss) {
          return ss
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return zs("write")
        },
        writeFile: function(Cs, ts) {
          ss.set(Cs, ts)
        },
        deleteFile: function(Cs) {
          ss.delete(Cs)
        }
      }
    }

    function qs(ss, Cs, ts) {
      var os = new Map;
      return {
        compilerHost: ks({}, ss, {
          getCanonicalFileName: function(ss) {
            return ss
          },
          getDefaultLibFileName: function() {
            return "/" + ts.getDefaultLibFileName(Cs)
          },
          getNewLine: function() {
            return ss.newLine
          },
          getSourceFile: function(ks, Es) {
            var Ps, Os;
            return os.get(ks) || (Os = ts.createSourceFile(ks, ss.readFile(ks), null != (Ps = null != Es ? Es : Cs.target) ? Ps : ps(ts).target, !1), os.set(Os.fileName, Os), Os)
          },
          useCaseSensitiveFileNames: function() {
            return ss.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Cs) {
          var ts = os.has(Cs.fileName);
          return ss.writeFile(Cs.fileName, Cs.text), os.set(Cs.fileName, Cs), ts
        },
        deleteFile: function(Cs) {
          var ts = os.has(Cs.fileName);
          return os.delete(Cs.fileName), ss.deleteFile(Cs.fileName), ts
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);