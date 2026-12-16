export const id = 373;
export const ids = [373];
export const modules = {
  56224: (II, JI, iI) => {
    function pI() {
      return pI = Object.assign ? Object.assign.bind() : function(II) {
        for (var JI = 1; JI < arguments.length; JI++) {
          var iI = arguments[JI];
          for (var pI in iI)({}).hasOwnProperty.call(iI, pI) && (II[pI] = iI[pI])
        }
        return II
      }, pI.apply(null, arguments)
    }
    iI.d(JI, {
      e: () => kI,
      i: () => gI
    });
    var rI = !1;
    try {
      rI = "undefined" !== typeof localStorage
    } catch (PI) {}
    var mI = "undefined" !== typeof process,
      EI = rI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || mI && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(II) {
        return ""
      };

    function gI(II, JI, iI, rI, mI) {
      void 0 === rI && (rI = {});
      var EI = pI({}, uI(iI), rI),
        gI = function(II, JI, iI, rI, mI) {
          var EI = [].concat(JI),
            gI = eI(II, iI, rI),
            wI = gI.compilerHost,
            MI = gI.updateFile,
            uI = gI.deleteFile,
            xI = new Map,
            kI = 0,
            PI = pI({}, wI, {
              getProjectVersion: function() {
                return kI.toString()
              },
              getCompilationSettings: function() {
                return iI
              },
              getCustomTransformers: function() {
                return mI
              },
              getScriptFileNames: function() {
                return EI.slice()
              },
              getScriptSnapshot: function(JI) {
                var iI = II.readFile(JI);
                if (iI && "string" === typeof iI) return rI.ScriptSnapshot.fromString(iI)
              },
              getScriptVersion: function(II) {
                return xI.get(II) || "0"
              },
              writeFile: II.writeFile
            }),
            DI = {
              languageServiceHost: PI,
              updateFile: function(II) {
                kI++, xI.set(II.fileName, kI.toString()), EI.includes(II.fileName) || EI.push(II.fileName), MI(II)
              },
              deleteFile: function(II) {
                kI++, xI.set(II.fileName, kI.toString());
                var JI = EI.indexOf(II.fileName); - 1 !== JI && EI.splice(JI, 1), uI(II)
              }
            };
          return DI
        }(II, JI, EI, iI, mI),
        wI = gI.languageServiceHost,
        MI = gI.updateFile,
        xI = gI.deleteFile,
        kI = iI.createLanguageService(wI),
        PI = kI.getCompilerOptionsDiagnostics();
      if (PI.length) {
        var DI = eI(II, rI, iI);
        throw new Error(iI.formatDiagnostics(PI, DI.compilerHost))
      }
      return {
        name: "vfs",
        sys: II,
        languageService: kI,
        getSourceFile: function(II) {
          var JI;
          return null == (JI = kI.getProgram()) ? void 0 : JI.getSourceFile(II)
        },
        createFile: function(II, JI) {
          MI(iI.createSourceFile(II, JI, EI.target, !1))
        },
        updateFile: function(II, JI, pI) {
          var rI = kI.getProgram().getSourceFile(II);
          if (!rI) throw new Error("Did not find a source file for " + II);
          var mI = rI.text,
            EI = null != pI ? pI : iI.createTextSpan(0, mI.length),
            gI = mI.slice(0, EI.start) + JI + mI.slice(EI.start + EI.length),
            wI = iI.updateSourceFile(rI, gI, {
              span: EI,
              newLength: JI.length
            });
          MI(wI)
        },
        deleteFile: function(II) {
          var JI = kI.getProgram().getSourceFile(II);
          JI && xI(JI)
        }
      }
    }

    function wI(II) {
      throw new Error("Method '" + II + "' is not implemented.")
    }

    function MI(II, JI) {
      return function() {
        for (var iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
        var mI = JI.apply(void 0, pI),
          gI = "string" === typeof mI ? mI.slice(0, 80) + "..." : mI;
        return EI.apply(void 0, ["> " + II].concat(pI)), EI("< " + gI), mI
      }
    }
    var uI = function(II) {
        return pI({}, II.getDefaultCompilerOptions(), {
          jsx: II.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: II.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, II.versionMajorMinor && Number(II.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: II.ModuleResolutionKind.NodeJs
        })
      },
      xI = function(II) {
        return II.replace("/", "/lib.").toLowerCase()
      };

    function kI(II) {
      return {
        args: [],
        createDirectory: function() {
          return wI("createDirectory")
        },
        directoryExists: MI("directoryExists", (function(JI) {
          return Array.from(II.keys()).some((function(II) {
            return II.startsWith(JI)
          }))
        })),
        exit: function() {
          return wI("exit")
        },
        fileExists: MI("fileExists", (function(JI) {
          return II.has(JI) || II.has(xI(JI))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return wI("getExecutingFilePath")
        },
        readDirectory: MI("readDirectory", (function(JI) {
          return "/" === JI ? Array.from(II.keys()) : []
        })),
        readFile: MI("readFile", (function(JI) {
          var iI;
          return null != (iI = II.get(JI)) ? iI : II.get(xI(JI))
        })),
        resolvePath: function(II) {
          return II
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return wI("write")
        },
        writeFile: function(JI, iI) {
          II.set(JI, iI)
        },
        deleteFile: function(JI) {
          II.delete(JI)
        }
      }
    }

    function eI(II, JI, iI) {
      var rI = new Map;
      return {
        compilerHost: pI({}, II, {
          getCanonicalFileName: function(II) {
            return II
          },
          getDefaultLibFileName: function() {
            return "/" + iI.getDefaultLibFileName(JI)
          },
          getNewLine: function() {
            return II.newLine
          },
          getSourceFile: function(pI, mI) {
            var EI, gI;
            return rI.get(pI) || (gI = iI.createSourceFile(pI, II.readFile(pI), null != (EI = null != mI ? mI : JI.target) ? EI : uI(iI).target, !1), rI.set(gI.fileName, gI), gI)
          },
          useCaseSensitiveFileNames: function() {
            return II.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(JI) {
          var iI = rI.has(JI.fileName);
          return II.writeFile(JI.fileName, JI.text), rI.set(JI.fileName, JI), iI
        },
        deleteFile: function(JI) {
          var iI = rI.has(JI.fileName);
          return rI.delete(JI.fileName), II.deleteFile(JI.fileName), iI
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);