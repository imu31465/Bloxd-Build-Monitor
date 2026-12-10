export const id = 326;
export const ids = [326];
export const modules = {
  53300: (rr, Wr, or) => {
    function mr() {
      return mr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or)({}).hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, mr.apply(null, arguments)
    }
    or.d(Wr, {
      d: () => Sr,
      f: () => dr
    });
    var xr = !1;
    try {
      xr = "undefined" !== typeof localStorage
    } catch (Br) {}
    var Vr = "undefined" !== typeof process,
      Zr = xr && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Vr && {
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

    function dr(rr, Wr, or, xr, Vr) {
      void 0 === xr && (xr = {});
      var Zr = mr({}, Xr(or), xr),
        dr = function(rr, Wr, or, xr, Vr) {
          var Zr = [].concat(Wr),
            dr = Er(rr, or, xr),
            Rr = dr.compilerHost,
            gr = dr.updateFile,
            Xr = dr.deleteFile,
            nr = new Map,
            Sr = 0,
            Br = mr({}, Rr, {
              getProjectVersion: function() {
                return Sr.toString()
              },
              getCompilationSettings: function() {
                return or
              },
              getCustomTransformers: function() {
                return Vr
              },
              getScriptFileNames: function() {
                return Zr.slice()
              },
              getScriptSnapshot: function(Wr) {
                var or = rr.readFile(Wr);
                if (or && "string" === typeof or) return xr.ScriptSnapshot.fromString(or)
              },
              getScriptVersion: function(rr) {
                return nr.get(rr) || "0"
              },
              writeFile: rr.writeFile
            }),
            Nr = {
              languageServiceHost: Br,
              updateFile: function(rr) {
                Sr++, nr.set(rr.fileName, Sr.toString()), Zr.includes(rr.fileName) || Zr.push(rr.fileName), gr(rr)
              },
              deleteFile: function(rr) {
                Sr++, nr.set(rr.fileName, Sr.toString());
                var Wr = Zr.indexOf(rr.fileName); - 1 !== Wr && Zr.splice(Wr, 1), Xr(rr)
              }
            };
          return Nr
        }(rr, Wr, Zr, or, Vr),
        Rr = dr.languageServiceHost,
        gr = dr.updateFile,
        nr = dr.deleteFile,
        Sr = or.createLanguageService(Rr),
        Br = Sr.getCompilerOptionsDiagnostics();
      if (Br.length) {
        var Nr = Er(rr, xr, or);
        throw new Error(or.formatDiagnostics(Br, Nr.compilerHost))
      }
      return {
        name: "vfs",
        sys: rr,
        languageService: Sr,
        getSourceFile: function(rr) {
          var Wr;
          return null == (Wr = Sr.getProgram()) ? void 0 : Wr.getSourceFile(rr)
        },
        createFile: function(rr, Wr) {
          gr(or.createSourceFile(rr, Wr, Zr.target, !1))
        },
        updateFile: function(rr, Wr, mr) {
          var xr = Sr.getProgram().getSourceFile(rr);
          if (!xr) throw new Error("Did not find a source file for " + rr);
          var Vr = xr.text,
            Zr = null != mr ? mr : or.createTextSpan(0, Vr.length),
            dr = Vr.slice(0, Zr.start) + Wr + Vr.slice(Zr.start + Zr.length),
            Rr = or.updateSourceFile(xr, dr, {
              span: Zr,
              newLength: Wr.length
            });
          gr(Rr)
        },
        deleteFile: function(rr) {
          var Wr = Sr.getProgram().getSourceFile(rr);
          Wr && nr(Wr)
        }
      }
    }

    function Rr(rr) {
      throw new Error("Method '" + rr + "' is not implemented.")
    }

    function gr(rr, Wr) {
      return function() {
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        var Vr = Wr.apply(void 0, mr),
          dr = "string" === typeof Vr ? Vr.slice(0, 80) + "..." : Vr;
        return Zr.apply(void 0, ["> " + rr].concat(mr)), Zr("< " + dr), Vr
      }
    }
    var Xr = function(rr) {
        return mr({}, rr.getDefaultCompilerOptions(), {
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
      nr = function(rr) {
        return rr.replace("/", "/lib.").toLowerCase()
      };

    function Sr(rr) {
      return {
        args: [],
        createDirectory: function() {
          return Rr("createDirectory")
        },
        directoryExists: gr("directoryExists", (function(Wr) {
          return Array.from(rr.keys()).some((function(rr) {
            return rr.startsWith(Wr)
          }))
        })),
        exit: function() {
          return Rr("exit")
        },
        fileExists: gr("fileExists", (function(Wr) {
          return rr.has(Wr) || rr.has(nr(Wr))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Rr("getExecutingFilePath")
        },
        readDirectory: gr("readDirectory", (function(Wr) {
          return "/" === Wr ? Array.from(rr.keys()) : []
        })),
        readFile: gr("readFile", (function(Wr) {
          var or;
          return null != (or = rr.get(Wr)) ? or : rr.get(nr(Wr))
        })),
        resolvePath: function(rr) {
          return rr
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Rr("write")
        },
        writeFile: function(Wr, or) {
          rr.set(Wr, or)
        },
        deleteFile: function(Wr) {
          rr.delete(Wr)
        }
      }
    }

    function Er(rr, Wr, or) {
      var xr = new Map;
      return {
        compilerHost: mr({}, rr, {
          getCanonicalFileName: function(rr) {
            return rr
          },
          getDefaultLibFileName: function() {
            return "/" + or.getDefaultLibFileName(Wr)
          },
          getNewLine: function() {
            return rr.newLine
          },
          getSourceFile: function(mr, Vr) {
            var Zr, dr;
            return xr.get(mr) || (dr = or.createSourceFile(mr, rr.readFile(mr), null != (Zr = null != Vr ? Vr : Wr.target) ? Zr : Xr(or).target, !1), xr.set(dr.fileName, dr), dr)
          },
          useCaseSensitiveFileNames: function() {
            return rr.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Wr) {
          var or = xr.has(Wr.fileName);
          return rr.writeFile(Wr.fileName, Wr.text), xr.set(Wr.fileName, Wr), or
        },
        deleteFile: function(Wr) {
          var or = xr.has(Wr.fileName);
          return xr.delete(Wr.fileName), rr.deleteFile(Wr.fileName), or
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);