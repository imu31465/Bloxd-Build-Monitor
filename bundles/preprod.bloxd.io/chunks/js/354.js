export const id = 354;
export const ids = [354];
export const modules = {
  54680: (pp, op, gp) => {
    function Zp() {
      return Zp = Object.assign ? Object.assign.bind() : function(pp) {
        for (var op = 1; op < arguments.length; op++) {
          var gp = arguments[op];
          for (var Zp in gp)({}).hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
        }
        return pp
      }, Zp.apply(null, arguments)
    }
    gp.d(op, {
      e: () => bp,
      h: () => Dp
    });
    var Tp = !1;
    try {
      Tp = "undefined" !== typeof localStorage
    } catch (qp) {}
    var zp = "undefined" !== typeof process,
      Op = Tp && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || zp && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(pp) {
        return ""
      };

    function Dp(pp, op, gp, Tp, zp) {
      void 0 === Tp && (Tp = {});
      var Op = Zp({}, Ip(gp), Tp),
        Dp = function(pp, op, gp, Tp, zp) {
          var Op = [].concat(op),
            Dp = jp(pp, gp, Tp),
            ap = Dp.compilerHost,
            Bp = Dp.updateFile,
            Ip = Dp.deleteFile,
            lp = new Map,
            bp = 0,
            qp = Zp({}, ap, {
              getProjectVersion: function() {
                return bp.toString()
              },
              getCompilationSettings: function() {
                return gp
              },
              getCustomTransformers: function() {
                return zp
              },
              getScriptFileNames: function() {
                return Op.slice()
              },
              getScriptSnapshot: function(op) {
                var gp = pp.readFile(op);
                if (gp && "string" === typeof gp) return Tp.ScriptSnapshot.fromString(gp)
              },
              getScriptVersion: function(pp) {
                return lp.get(pp) || "0"
              },
              writeFile: pp.writeFile
            }),
            Cp = {
              languageServiceHost: qp,
              updateFile: function(pp) {
                bp++, lp.set(pp.fileName, bp.toString()), Op.includes(pp.fileName) || Op.push(pp.fileName), Bp(pp)
              },
              deleteFile: function(pp) {
                bp++, lp.set(pp.fileName, bp.toString());
                var op = Op.indexOf(pp.fileName); - 1 !== op && Op.splice(op, 1), Ip(pp)
              }
            };
          return Cp
        }(pp, op, Op, gp, zp),
        ap = Dp.languageServiceHost,
        Bp = Dp.updateFile,
        lp = Dp.deleteFile,
        bp = gp.createLanguageService(ap),
        qp = bp.getCompilerOptionsDiagnostics();
      if (qp.length) {
        var Cp = jp(pp, Tp, gp);
        throw new Error(gp.formatDiagnostics(qp, Cp.compilerHost))
      }
      return {
        name: "vfs",
        sys: pp,
        languageService: bp,
        getSourceFile: function(pp) {
          var op;
          return null == (op = bp.getProgram()) ? void 0 : op.getSourceFile(pp)
        },
        createFile: function(pp, op) {
          Bp(gp.createSourceFile(pp, op, Op.target, !1))
        },
        updateFile: function(pp, op, Zp) {
          var Tp = bp.getProgram().getSourceFile(pp);
          if (!Tp) throw new Error("Did not find a source file for " + pp);
          var zp = Tp.text,
            Op = null != Zp ? Zp : gp.createTextSpan(0, zp.length),
            Dp = zp.slice(0, Op.start) + op + zp.slice(Op.start + Op.length),
            ap = gp.updateSourceFile(Tp, Dp, {
              span: Op,
              newLength: op.length
            });
          Bp(ap)
        },
        deleteFile: function(pp) {
          var op = bp.getProgram().getSourceFile(pp);
          op && lp(op)
        }
      }
    }

    function ap(pp) {
      throw new Error("Method '" + pp + "' is not implemented.")
    }

    function Bp(pp, op) {
      return function() {
        for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        var zp = op.apply(void 0, Zp),
          Dp = "string" === typeof zp ? zp.slice(0, 80) + "..." : zp;
        return Op.apply(void 0, ["> " + pp].concat(Zp)), Op("< " + Dp), zp
      }
    }
    var Ip = function(pp) {
        return Zp({}, pp.getDefaultCompilerOptions(), {
          jsx: pp.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: pp.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, pp.versionMajorMinor && Number(pp.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: pp.ModuleResolutionKind.NodeJs
        })
      },
      lp = function(pp) {
        return pp.replace("/", "/lib.").toLowerCase()
      };

    function bp(pp) {
      return {
        args: [],
        createDirectory: function() {
          return ap("createDirectory")
        },
        directoryExists: Bp("directoryExists", (function(op) {
          return Array.from(pp.keys()).some((function(pp) {
            return pp.startsWith(op)
          }))
        })),
        exit: function() {
          return ap("exit")
        },
        fileExists: Bp("fileExists", (function(op) {
          return pp.has(op) || pp.has(lp(op))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return ap("getExecutingFilePath")
        },
        readDirectory: Bp("readDirectory", (function(op) {
          return "/" === op ? Array.from(pp.keys()) : []
        })),
        readFile: Bp("readFile", (function(op) {
          var gp;
          return null != (gp = pp.get(op)) ? gp : pp.get(lp(op))
        })),
        resolvePath: function(pp) {
          return pp
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return ap("write")
        },
        writeFile: function(op, gp) {
          pp.set(op, gp)
        },
        deleteFile: function(op) {
          pp.delete(op)
        }
      }
    }

    function jp(pp, op, gp) {
      var Tp = new Map;
      return {
        compilerHost: Zp({}, pp, {
          getCanonicalFileName: function(pp) {
            return pp
          },
          getDefaultLibFileName: function() {
            return "/" + gp.getDefaultLibFileName(op)
          },
          getNewLine: function() {
            return pp.newLine
          },
          getSourceFile: function(Zp, zp) {
            var Op, Dp;
            return Tp.get(Zp) || (Dp = gp.createSourceFile(Zp, pp.readFile(Zp), null != (Op = null != zp ? zp : op.target) ? Op : Ip(gp).target, !1), Tp.set(Dp.fileName, Dp), Dp)
          },
          useCaseSensitiveFileNames: function() {
            return pp.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(op) {
          var gp = Tp.has(op.fileName);
          return pp.writeFile(op.fileName, op.text), Tp.set(op.fileName, op), gp
        },
        deleteFile: function(op) {
          var gp = Tp.has(op.fileName);
          return Tp.delete(op.fileName), pp.deleteFile(op.fileName), gp
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);