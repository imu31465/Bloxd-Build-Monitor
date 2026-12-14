export const id = 354;
export const ids = [354];
export const modules = {
  54877: (YY, QY, bY) => {
    function lY() {
      return lY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY)({}).hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, lY.apply(null, arguments)
    }
    bY.d(QY, {
      d: () => fY,
      e: () => BY
    });
    var HY = !1;
    try {
      HY = "undefined" !== typeof localStorage
    } catch (oY) {}
    var vY = "undefined" !== typeof process,
      qY = HY && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || vY && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(YY) {
        return ""
      };

    function BY(YY, QY, bY, HY, vY) {
      void 0 === HY && (HY = {});
      var qY = lY({}, pY(bY), HY),
        BY = function(YY, QY, bY, HY, vY) {
          var qY = [].concat(QY),
            BY = CY(YY, bY, HY),
            VY = BY.compilerHost,
            yY = BY.updateFile,
            pY = BY.deleteFile,
            ZY = new Map,
            fY = 0,
            oY = lY({}, VY, {
              getProjectVersion: function() {
                return fY.toString()
              },
              getCompilationSettings: function() {
                return bY
              },
              getCustomTransformers: function() {
                return vY
              },
              getScriptFileNames: function() {
                return qY.slice()
              },
              getScriptSnapshot: function(QY) {
                var bY = YY.readFile(QY);
                if (bY && "string" === typeof bY) return HY.ScriptSnapshot.fromString(bY)
              },
              getScriptVersion: function(YY) {
                return ZY.get(YY) || "0"
              },
              writeFile: YY.writeFile
            }),
            FY = {
              languageServiceHost: oY,
              updateFile: function(YY) {
                fY++, ZY.set(YY.fileName, fY.toString()), qY.includes(YY.fileName) || qY.push(YY.fileName), yY(YY)
              },
              deleteFile: function(YY) {
                fY++, ZY.set(YY.fileName, fY.toString());
                var QY = qY.indexOf(YY.fileName); - 1 !== QY && qY.splice(QY, 1), pY(YY)
              }
            };
          return FY
        }(YY, QY, qY, bY, vY),
        VY = BY.languageServiceHost,
        yY = BY.updateFile,
        ZY = BY.deleteFile,
        fY = bY.createLanguageService(VY),
        oY = fY.getCompilerOptionsDiagnostics();
      if (oY.length) {
        var FY = CY(YY, HY, bY);
        throw new Error(bY.formatDiagnostics(oY, FY.compilerHost))
      }
      return {
        name: "vfs",
        sys: YY,
        languageService: fY,
        getSourceFile: function(YY) {
          var QY;
          return null == (QY = fY.getProgram()) ? void 0 : QY.getSourceFile(YY)
        },
        createFile: function(YY, QY) {
          yY(bY.createSourceFile(YY, QY, qY.target, !1))
        },
        updateFile: function(YY, QY, lY) {
          var HY = fY.getProgram().getSourceFile(YY);
          if (!HY) throw new Error("Did not find a source file for " + YY);
          var vY = HY.text,
            qY = null != lY ? lY : bY.createTextSpan(0, vY.length),
            BY = vY.slice(0, qY.start) + QY + vY.slice(qY.start + qY.length),
            VY = bY.updateSourceFile(HY, BY, {
              span: qY,
              newLength: QY.length
            });
          yY(VY)
        },
        deleteFile: function(YY) {
          var QY = fY.getProgram().getSourceFile(YY);
          QY && ZY(QY)
        }
      }
    }

    function VY(YY) {
      throw new Error("Method '" + YY + "' is not implemented.")
    }

    function yY(YY, QY) {
      return function() {
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        var vY = QY.apply(void 0, lY),
          BY = "string" === typeof vY ? vY.slice(0, 80) + "..." : vY;
        return qY.apply(void 0, ["> " + YY].concat(lY)), qY("< " + BY), vY
      }
    }
    var pY = function(YY) {
        return lY({}, YY.getDefaultCompilerOptions(), {
          jsx: YY.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: YY.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, YY.versionMajorMinor && Number(YY.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: YY.ModuleResolutionKind.NodeJs
        })
      },
      ZY = function(YY) {
        return YY.replace("/", "/lib.").toLowerCase()
      };

    function fY(YY) {
      return {
        args: [],
        createDirectory: function() {
          return VY("createDirectory")
        },
        directoryExists: yY("directoryExists", (function(QY) {
          return Array.from(YY.keys()).some((function(YY) {
            return YY.startsWith(QY)
          }))
        })),
        exit: function() {
          return VY("exit")
        },
        fileExists: yY("fileExists", (function(QY) {
          return YY.has(QY) || YY.has(ZY(QY))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return VY("getExecutingFilePath")
        },
        readDirectory: yY("readDirectory", (function(QY) {
          return "/" === QY ? Array.from(YY.keys()) : []
        })),
        readFile: yY("readFile", (function(QY) {
          var bY;
          return null != (bY = YY.get(QY)) ? bY : YY.get(ZY(QY))
        })),
        resolvePath: function(YY) {
          return YY
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return VY("write")
        },
        writeFile: function(QY, bY) {
          YY.set(QY, bY)
        },
        deleteFile: function(QY) {
          YY.delete(QY)
        }
      }
    }

    function CY(YY, QY, bY) {
      var HY = new Map;
      return {
        compilerHost: lY({}, YY, {
          getCanonicalFileName: function(YY) {
            return YY
          },
          getDefaultLibFileName: function() {
            return "/" + bY.getDefaultLibFileName(QY)
          },
          getNewLine: function() {
            return YY.newLine
          },
          getSourceFile: function(lY, vY) {
            var qY, BY;
            return HY.get(lY) || (BY = bY.createSourceFile(lY, YY.readFile(lY), null != (qY = null != vY ? vY : QY.target) ? qY : pY(bY).target, !1), HY.set(BY.fileName, BY), BY)
          },
          useCaseSensitiveFileNames: function() {
            return YY.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(QY) {
          var bY = HY.has(QY.fileName);
          return YY.writeFile(QY.fileName, QY.text), HY.set(QY.fileName, QY), bY
        },
        deleteFile: function(QY) {
          var bY = HY.has(QY.fileName);
          return HY.delete(QY.fileName), YY.deleteFile(QY.fileName), bY
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);