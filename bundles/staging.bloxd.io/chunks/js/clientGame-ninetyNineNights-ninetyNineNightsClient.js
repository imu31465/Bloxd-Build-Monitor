export const id = 27;
export const ids = [27];
export const modules = {
  66097: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => HY
    });
    var lY = bY(1393);
    const HY = function(YY, QY, bY) {
      let HY;
      return {
        onCreate: YY => {
          HY = YY
        },
        onPlayerClick: (YY, QY, bY, vY, qY, BY) => {
          QY || "Workbench" !== HY.getMetaInfo(BY).rootName || lY.c.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);