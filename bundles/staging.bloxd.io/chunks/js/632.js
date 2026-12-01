export const id = 632;
export const ids = [632];
export const modules = {
  54692: (rr, Lr, tr) => {
    function pr() {
      return pr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr)({}).hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, pr.apply(null, arguments)
    }
    tr.d(Lr, {
      d: () => yr,
      h: () => br
    });
    var sr = !1;
    try {
      sr = "undefined" !== typeof localStorage
    } catch (Br) {}
    var Kr = "undefined" !== typeof process,
      Cr = sr && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Kr && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(rr) {
        return ""
      };

    function br(rr, Lr, tr, sr, Kr) {
      void 0 === sr && (sr = {});
      var Cr = pr({}, Rr(tr), sr),
        br = function(rr, Lr, tr, sr, Kr) {
          var Cr = [].concat(Lr),
            br = qr(rr, tr, sr),
            kr = br.compilerHost,
            Sr = br.updateFile,
            Rr = br.deleteFile,
            Nr = new Map,
            yr = 0,
            Br = pr({}, kr, {
              getProjectVersion: function() {
                return yr.toString()
              },
              getCompilationSettings: function() {
                return tr
              },
              getCustomTransformers: function() {
                return Kr
              },
              getScriptFileNames: function() {
                return Cr.slice()
              },
              getScriptSnapshot: function(Lr) {
                var tr = rr.readFile(Lr);
                if (tr && "string" === typeof tr) return sr.ScriptSnapshot.fromString(tr)
              },
              getScriptVersion: function(rr) {
                return Nr.get(rr) || "0"
              },
              writeFile: rr.writeFile
            }),
            ar = {
              languageServiceHost: Br,
              updateFile: function(rr) {
                yr++, Nr.set(rr.fileName, yr.toString()), Cr.includes(rr.fileName) || Cr.push(rr.fileName), Sr(rr)
              },
              deleteFile: function(rr) {
                yr++, Nr.set(rr.fileName, yr.toString());
                var Lr = Cr.indexOf(rr.fileName); - 1 !== Lr && Cr.splice(Lr, 1), Rr(rr)
              }
            };
          return ar
        }(rr, Lr, Cr, tr, Kr),
        kr = br.languageServiceHost,
        Sr = br.updateFile,
        Nr = br.deleteFile,
        yr = tr.createLanguageService(kr),
        Br = yr.getCompilerOptionsDiagnostics();
      if (Br.length) {
        var ar = qr(rr, sr, tr);
        throw new Error(tr.formatDiagnostics(Br, ar.compilerHost))
      }
      return {
        name: "vfs",
        sys: rr,
        languageService: yr,
        getSourceFile: function(rr) {
          var Lr;
          return null == (Lr = yr.getProgram()) ? void 0 : Lr.getSourceFile(rr)
        },
        createFile: function(rr, Lr) {
          Sr(tr.createSourceFile(rr, Lr, Cr.target, !1))
        },
        updateFile: function(rr, Lr, pr) {
          var sr = yr.getProgram().getSourceFile(rr);
          if (!sr) throw new Error("Did not find a source file for " + rr);
          var Kr = sr.text,
            Cr = null != pr ? pr : tr.createTextSpan(0, Kr.length),
            br = Kr.slice(0, Cr.start) + Lr + Kr.slice(Cr.start + Cr.length),
            kr = tr.updateSourceFile(sr, br, {
              span: Cr,
              newLength: Lr.length
            });
          Sr(kr)
        },
        deleteFile: function(rr) {
          var Lr = yr.getProgram().getSourceFile(rr);
          Lr && Nr(Lr)
        }
      }
    }

    function kr(rr) {
      throw new Error("Method '" + rr + "' is not implemented.")
    }

    function Sr(rr, Lr) {
      return function() {
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        var Kr = Lr.apply(void 0, pr),
          br = "string" === typeof Kr ? Kr.slice(0, 80) + "..." : Kr;
        return Cr.apply(void 0, ["> " + rr].concat(pr)), Cr("< " + br), Kr
      }
    }
    var Rr = function(rr) {
        return pr({}, rr.getDefaultCompilerOptions(), {
          jsx: rr.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: rr.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, rr.versionMajorMinor && Number(rr.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: rr.ModuleResolutionKind.NodeJs
        })
      },
      Nr = function(rr) {
        return rr.replace("/", "/lib.").toLowerCase()
      };

    function yr(rr) {
      return {
        args: [],
        createDirectory: function() {
          return kr("createDirectory")
        },
        directoryExists: Sr("directoryExists", (function(Lr) {
          return Array.from(rr.keys()).some((function(rr) {
            return rr.startsWith(Lr)
          }))
        })),
        exit: function() {
          return kr("exit")
        },
        fileExists: Sr("fileExists", (function(Lr) {
          return rr.has(Lr) || rr.has(Nr(Lr))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return kr("getExecutingFilePath")
        },
        readDirectory: Sr("readDirectory", (function(Lr) {
          return "/" === Lr ? Array.from(rr.keys()) : []
        })),
        readFile: Sr("readFile", (function(Lr) {
          var tr;
          return null != (tr = rr.get(Lr)) ? tr : rr.get(Nr(Lr))
        })),
        resolvePath: function(rr) {
          return rr
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return kr("write")
        },
        writeFile: function(Lr, tr) {
          rr.set(Lr, tr)
        },
        deleteFile: function(Lr) {
          rr.delete(Lr)
        }
      }
    }

    function qr(rr, Lr, tr) {
      var sr = new Map;
      return {
        compilerHost: pr({}, rr, {
          getCanonicalFileName: function(rr) {
            return rr
          },
          getDefaultLibFileName: function() {
            return "/" + tr.getDefaultLibFileName(Lr)
          },
          getNewLine: function() {
            return rr.newLine
          },
          getSourceFile: function(pr, Kr) {
            var Cr, br;
            return sr.get(pr) || (br = tr.createSourceFile(pr, rr.readFile(pr), null != (Cr = null != Kr ? Kr : Lr.target) ? Cr : Rr(tr).target, !1), sr.set(br.fileName, br), br)
          },
          useCaseSensitiveFileNames: function() {
            return rr.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Lr) {
          var tr = sr.has(Lr.fileName);
          return rr.writeFile(Lr.fileName, Lr.text), sr.set(Lr.fileName, Lr), tr
        },
        deleteFile: function(Lr) {
          var tr = sr.has(Lr.fileName);
          return sr.delete(Lr.fileName), rr.deleteFile(Lr.fileName), tr
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);