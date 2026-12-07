export const id = 658;
export const ids = [658];
export const modules = {
  56849: (bb, Lb, Qb) => {
    function Yb() {
      return Yb = Object.assign ? Object.assign.bind() : function(bb) {
        for (var Lb = 1; Lb < arguments.length; Lb++) {
          var Qb = arguments[Lb];
          for (var Yb in Qb)({}).hasOwnProperty.call(Qb, Yb) && (bb[Yb] = Qb[Yb])
        }
        return bb
      }, Yb.apply(null, arguments)
    }
    Qb.d(Lb, {
      d: () => wb,
      f: () => rb
    });
    var Vb = !1;
    try {
      Vb = "undefined" !== typeof localStorage
    } catch (Gb) {}
    var Hb = "undefined" !== typeof process,
      Sb = Vb && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Hb && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(bb) {
        return ""
      };

    function rb(bb, Lb, Qb, Vb, Hb) {
      void 0 === Vb && (Vb = {});
      var Sb = Yb({}, Ab(Qb), Vb),
        rb = function(bb, Lb, Qb, Vb, Hb) {
          var Sb = [].concat(Lb),
            rb = Xb(bb, Qb, Vb),
            fb = rb.compilerHost,
            mb = rb.updateFile,
            Ab = rb.deleteFile,
            Fb = new Map,
            wb = 0,
            Gb = Yb({}, fb, {
              getProjectVersion: function() {
                return wb.toString()
              },
              getCompilationSettings: function() {
                return Qb
              },
              getCustomTransformers: function() {
                return Hb
              },
              getScriptFileNames: function() {
                return Sb.slice()
              },
              getScriptSnapshot: function(Lb) {
                var Qb = bb.readFile(Lb);
                if (Qb && "string" === typeof Qb) return Vb.ScriptSnapshot.fromString(Qb)
              },
              getScriptVersion: function(bb) {
                return Fb.get(bb) || "0"
              },
              writeFile: bb.writeFile
            }),
            Tb = {
              languageServiceHost: Gb,
              updateFile: function(bb) {
                wb++, Fb.set(bb.fileName, wb.toString()), Sb.includes(bb.fileName) || Sb.push(bb.fileName), mb(bb)
              },
              deleteFile: function(bb) {
                wb++, Fb.set(bb.fileName, wb.toString());
                var Lb = Sb.indexOf(bb.fileName); - 1 !== Lb && Sb.splice(Lb, 1), Ab(bb)
              }
            };
          return Tb
        }(bb, Lb, Sb, Qb, Hb),
        fb = rb.languageServiceHost,
        mb = rb.updateFile,
        Fb = rb.deleteFile,
        wb = Qb.createLanguageService(fb),
        Gb = wb.getCompilerOptionsDiagnostics();
      if (Gb.length) {
        var Tb = Xb(bb, Vb, Qb);
        throw new Error(Qb.formatDiagnostics(Gb, Tb.compilerHost))
      }
      return {
        name: "vfs",
        sys: bb,
        languageService: wb,
        getSourceFile: function(bb) {
          var Lb;
          return null == (Lb = wb.getProgram()) ? void 0 : Lb.getSourceFile(bb)
        },
        createFile: function(bb, Lb) {
          mb(Qb.createSourceFile(bb, Lb, Sb.target, !1))
        },
        updateFile: function(bb, Lb, Yb) {
          var Vb = wb.getProgram().getSourceFile(bb);
          if (!Vb) throw new Error("Did not find a source file for " + bb);
          var Hb = Vb.text,
            Sb = null != Yb ? Yb : Qb.createTextSpan(0, Hb.length),
            rb = Hb.slice(0, Sb.start) + Lb + Hb.slice(Sb.start + Sb.length),
            fb = Qb.updateSourceFile(Vb, rb, {
              span: Sb,
              newLength: Lb.length
            });
          mb(fb)
        },
        deleteFile: function(bb) {
          var Lb = wb.getProgram().getSourceFile(bb);
          Lb && Fb(Lb)
        }
      }
    }

    function fb(bb) {
      throw new Error("Method '" + bb + "' is not implemented.")
    }

    function mb(bb, Lb) {
      return function() {
        for (var Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
        var Hb = Lb.apply(void 0, Yb),
          rb = "string" === typeof Hb ? Hb.slice(0, 80) + "..." : Hb;
        return Sb.apply(void 0, ["> " + bb].concat(Yb)), Sb("< " + rb), Hb
      }
    }
    var Ab = function(bb) {
        return Yb({}, bb.getDefaultCompilerOptions(), {
          jsx: bb.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: bb.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, bb.versionMajorMinor && Number(bb.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: bb.ModuleResolutionKind.NodeJs
        })
      },
      Fb = function(bb) {
        return bb.replace("/", "/lib.").toLowerCase()
      };

    function wb(bb) {
      return {
        args: [],
        createDirectory: function() {
          return fb("createDirectory")
        },
        directoryExists: mb("directoryExists", (function(Lb) {
          return Array.from(bb.keys()).some((function(bb) {
            return bb.startsWith(Lb)
          }))
        })),
        exit: function() {
          return fb("exit")
        },
        fileExists: mb("fileExists", (function(Lb) {
          return bb.has(Lb) || bb.has(Fb(Lb))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return fb("getExecutingFilePath")
        },
        readDirectory: mb("readDirectory", (function(Lb) {
          return "/" === Lb ? Array.from(bb.keys()) : []
        })),
        readFile: mb("readFile", (function(Lb) {
          var Qb;
          return null != (Qb = bb.get(Lb)) ? Qb : bb.get(Fb(Lb))
        })),
        resolvePath: function(bb) {
          return bb
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return fb("write")
        },
        writeFile: function(Lb, Qb) {
          bb.set(Lb, Qb)
        },
        deleteFile: function(Lb) {
          bb.delete(Lb)
        }
      }
    }

    function Xb(bb, Lb, Qb) {
      var Vb = new Map;
      return {
        compilerHost: Yb({}, bb, {
          getCanonicalFileName: function(bb) {
            return bb
          },
          getDefaultLibFileName: function() {
            return "/" + Qb.getDefaultLibFileName(Lb)
          },
          getNewLine: function() {
            return bb.newLine
          },
          getSourceFile: function(Yb, Hb) {
            var Sb, rb;
            return Vb.get(Yb) || (rb = Qb.createSourceFile(Yb, bb.readFile(Yb), null != (Sb = null != Hb ? Hb : Lb.target) ? Sb : Ab(Qb).target, !1), Vb.set(rb.fileName, rb), rb)
          },
          useCaseSensitiveFileNames: function() {
            return bb.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Lb) {
          var Qb = Vb.has(Lb.fileName);
          return bb.writeFile(Lb.fileName, Lb.text), Vb.set(Lb.fileName, Lb), Qb
        },
        deleteFile: function(Lb) {
          var Qb = Vb.has(Lb.fileName);
          return Vb.delete(Lb.fileName), bb.deleteFile(Lb.fileName), Qb
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);