export const id = 324;
export const ids = [324];
export const modules = {
  56429: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {}
    KF.AUTOSAMPLERSUFFIX = "Sampler", KF.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", KF.ALPHA_DISABLE = 0, KF.ALPHA_ADD = 1, KF.ALPHA_COMBINE = 2, KF.ALPHA_SUBTRACT = 3, KF.ALPHA_MULTIPLY = 4, KF.ALPHA_MAXIMIZED = 5, KF.ALPHA_ONEONE = 6, KF.ALPHA_PREMULTIPLIED = 7, KF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, KF.ALPHA_INTERPOLATE = 9, KF.ALPHA_SCREENMODE = 10, KF.ALPHA_ONEONE_ONEONE = 11, KF.ALPHA_ALPHATOCOLOR = 12, KF.ALPHA_REVERSEONEMINUS = 13, KF.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, KF.ALPHA_ONEONE_ONEZERO = 15, KF.ALPHA_EXCLUSION = 16, KF.ALPHA_LAYER_ACCUMULATE = 17, KF.ALPHA_MIN = 18, KF.ALPHA_MAX = 19, KF.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, KF.ALPHA_REPLACE_COLOR = 21, KF.ALPHA_EQUATION_ADD = 0, KF.ALPHA_EQUATION_SUBSTRACT = 1, KF.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, KF.ALPHA_EQUATION_MAX = 3, KF.ALPHA_EQUATION_MIN = 4, KF.ALPHA_EQUATION_DARKEN = 5, KF.DELAYLOADSTATE_NONE = 0, KF.DELAYLOADSTATE_LOADED = 1, KF.DELAYLOADSTATE_LOADING = 2, KF.DELAYLOADSTATE_NOTLOADED = 4, KF.NEVER = 512, KF.ALWAYS = 519, KF.LESS = 513, KF.EQUAL = 514, KF.LEQUAL = 515, KF.GREATER = 516, KF.GEQUAL = 518, KF.NOTEQUAL = 517, KF.KEEP = 7680, KF.ZERO = 0, KF.REPLACE = 7681, KF.INCR = 7682, KF.DECR = 7683, KF.INVERT = 5386, KF.INCR_WRAP = 34055, KF.DECR_WRAP = 34056, KF.TEXTURE_CLAMP_ADDRESSMODE = 0, KF.TEXTURE_WRAP_ADDRESSMODE = 1, KF.TEXTURE_MIRROR_ADDRESSMODE = 2, KF.TEXTURE_REPETITION_NONE = 0, KF.TEXTURE_REPETITION_NOISE_BLEND = 1, KF.TEXTURE_REPETITION_HEX_TILING = 2, KF.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, KF.TEXTURE_REPETITION_VORONOI_BOMBING = 4, KF.TEXTURE_CREATIONFLAG_STORAGE = 1, KF.TEXTUREFORMAT_ALPHA = 0, KF.TEXTUREFORMAT_LUMINANCE = 1, KF.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, KF.TEXTUREFORMAT_RGB = 4, KF.TEXTUREFORMAT_RGBA = 5, KF.TEXTUREFORMAT_RED = 6, KF.TEXTUREFORMAT_R = 6, KF.TEXTUREFORMAT_R16_UNORM = 33322, KF.TEXTUREFORMAT_RG16_UNORM = 33324, KF.TEXTUREFORMAT_RGB16_UNORM = 32852, KF.TEXTUREFORMAT_RGBA16_UNORM = 32859, KF.TEXTUREFORMAT_R16_SNORM = 36760, KF.TEXTUREFORMAT_RG16_SNORM = 36761, KF.TEXTUREFORMAT_RGB16_SNORM = 36762, KF.TEXTUREFORMAT_RGBA16_SNORM = 36763, KF.TEXTUREFORMAT_RG = 7, KF.TEXTUREFORMAT_RED_INTEGER = 8, KF.TEXTUREFORMAT_R_INTEGER = 8, KF.TEXTUREFORMAT_RG_INTEGER = 9, KF.TEXTUREFORMAT_RGB_INTEGER = 10, KF.TEXTUREFORMAT_RGBA_INTEGER = 11, KF.TEXTUREFORMAT_BGRA = 12, KF.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, KF.TEXTUREFORMAT_DEPTH32_FLOAT = 14, KF.TEXTUREFORMAT_DEPTH16 = 15, KF.TEXTUREFORMAT_DEPTH24 = 16, KF.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, KF.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, KF.TEXTUREFORMAT_STENCIL8 = 19, KF.TEXTUREFORMAT_UNDEFINED = 4294967295, KF.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, KF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, KF.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, KF.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, KF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, KF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, KF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, KF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, KF.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, KF.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, KF.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, KF.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, KF.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, KF.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, KF.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, KF.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, KF.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, KF.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, KF.TEXTURETYPE_UNSIGNED_BYTE = 0, KF.TEXTURETYPE_UNSIGNED_INT = 0, KF.TEXTURETYPE_FLOAT = 1, KF.TEXTURETYPE_HALF_FLOAT = 2, KF.TEXTURETYPE_BYTE = 3, KF.TEXTURETYPE_SHORT = 4, KF.TEXTURETYPE_UNSIGNED_SHORT = 5, KF.TEXTURETYPE_INT = 6, KF.TEXTURETYPE_UNSIGNED_INTEGER = 7, KF.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, KF.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, KF.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, KF.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, KF.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, KF.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, KF.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, KF.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, KF.TEXTURETYPE_UNDEFINED = 16, KF.TEXTURE_2D = 3553, KF.TEXTURE_2D_ARRAY = 35866, KF.TEXTURE_CUBE_MAP = 34067, KF.TEXTURE_CUBE_MAP_ARRAY = 3735928559, KF.TEXTURE_3D = 32879, KF.TEXTURE_NEAREST_SAMPLINGMODE = 1, KF.TEXTURE_NEAREST_NEAREST = 1, KF.TEXTURE_BILINEAR_SAMPLINGMODE = 2, KF.TEXTURE_LINEAR_LINEAR = 2, KF.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, KF.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, KF.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, KF.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, KF.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, KF.TEXTURE_NEAREST_LINEAR = 7, KF.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, KF.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, KF.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, KF.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, KF.TEXTURE_LINEAR_NEAREST = 12, KF.TEXTURE_EXPLICIT_MODE = 0, KF.TEXTURE_SPHERICAL_MODE = 1, KF.TEXTURE_PLANAR_MODE = 2, KF.TEXTURE_CUBIC_MODE = 3, KF.TEXTURE_PROJECTION_MODE = 4, KF.TEXTURE_SKYBOX_MODE = 5, KF.TEXTURE_INVCUBIC_MODE = 6, KF.TEXTURE_EQUIRECTANGULAR_MODE = 7, KF.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, KF.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, KF.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, KF.TEXTURE_FILTERING_QUALITY_HIGH = 64, KF.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, KF.TEXTURE_FILTERING_QUALITY_LOW = 8, KF.SCALEMODE_FLOOR = 1, KF.SCALEMODE_NEAREST = 2, KF.SCALEMODE_CEILING = 3, KF.MATERIAL_TextureDirtyFlag = 1, KF.MATERIAL_LightDirtyFlag = 2, KF.MATERIAL_FresnelDirtyFlag = 4, KF.MATERIAL_AttributesDirtyFlag = 8, KF.MATERIAL_MiscDirtyFlag = 16, KF.MATERIAL_PrePassDirtyFlag = 32, KF.MATERIAL_ImageProcessingDirtyFlag = 64, KF.MATERIAL_AllDirtyFlag = 127, KF.MATERIAL_TriangleFillMode = 0, KF.MATERIAL_WireFrameFillMode = 1, KF.MATERIAL_PointFillMode = 2, KF.MATERIAL_PointListDrawMode = 3, KF.MATERIAL_LineListDrawMode = 4, KF.MATERIAL_LineLoopDrawMode = 5, KF.MATERIAL_LineStripDrawMode = 6, KF.MATERIAL_TriangleStripDrawMode = 7, KF.MATERIAL_TriangleFanDrawMode = 8, KF.MATERIAL_ClockWiseSideOrientation = 0, KF.MATERIAL_CounterClockWiseSideOrientation = 1, KF.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, KF.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, KF.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, KF.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, KF.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, KF.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, KF.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, KF.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, KF.ACTION_NothingTrigger = 0, KF.ACTION_OnPickTrigger = 1, KF.ACTION_OnLeftPickTrigger = 2, KF.ACTION_OnRightPickTrigger = 3, KF.ACTION_OnCenterPickTrigger = 4, KF.ACTION_OnPickDownTrigger = 5, KF.ACTION_OnDoublePickTrigger = 6, KF.ACTION_OnPickUpTrigger = 7, KF.ACTION_OnPickOutTrigger = 16, KF.ACTION_OnLongPressTrigger = 8, KF.ACTION_OnPointerOverTrigger = 9, KF.ACTION_OnPointerOutTrigger = 10, KF.ACTION_OnEveryFrameTrigger = 11, KF.ACTION_OnIntersectionEnterTrigger = 12, KF.ACTION_OnIntersectionExitTrigger = 13, KF.ACTION_OnKeyDownTrigger = 14, KF.ACTION_OnKeyUpTrigger = 15, KF.PARTICLES_BILLBOARDMODE_Y = 2, KF.PARTICLES_BILLBOARDMODE_ALL = 7, KF.PARTICLES_BILLBOARDMODE_STRETCHED = 8, KF.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, KF.MESHES_CULLINGSTRATEGY_STANDARD = 0, KF.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, KF.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, KF.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, KF.SCENELOADER_NO_LOGGING = 0, KF.SCENELOADER_MINIMAL_LOGGING = 1, KF.SCENELOADER_SUMMARY_LOGGING = 2, KF.SCENELOADER_DETAILED_LOGGING = 3, KF.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, KF.PREPASS_POSITION_TEXTURE_TYPE = 1, KF.PREPASS_VELOCITY_TEXTURE_TYPE = 2, KF.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, KF.PREPASS_COLOR_TEXTURE_TYPE = 4, KF.PREPASS_DEPTH_TEXTURE_TYPE = 5, KF.PREPASS_NORMAL_TEXTURE_TYPE = 6, KF.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, KF.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, KF.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, KF.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, KF.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, KF.PREPASS_ALBEDO_TEXTURE_TYPE = 12, KF.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, KF.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, KF.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, KF.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, KF.BUFFER_CREATIONFLAG_READ = 1, KF.BUFFER_CREATIONFLAG_WRITE = 2, KF.BUFFER_CREATIONFLAG_READWRITE = 3, KF.BUFFER_CREATIONFLAG_UNIFORM = 4, KF.BUFFER_CREATIONFLAG_VERTEX = 8, KF.BUFFER_CREATIONFLAG_INDEX = 16, KF.BUFFER_CREATIONFLAG_STORAGE = 32, KF.BUFFER_CREATIONFLAG_INDIRECT = 64, KF.RENDERPASS_MAIN = 0, KF.INPUT_ALT_KEY = 18, KF.INPUT_CTRL_KEY = 17, KF.INPUT_META_KEY1 = 91, KF.INPUT_META_KEY2 = 92, KF.INPUT_META_KEY3 = 93, KF.INPUT_SHIFT_KEY = 16, KF.SNAPSHOTRENDERING_STANDARD = 0, KF.SNAPSHOTRENDERING_FAST = 1, KF.PERSPECTIVE_CAMERA = 0, KF.ORTHOGRAPHIC_CAMERA = 1, KF.FOVMODE_VERTICAL_FIXED = 0, KF.FOVMODE_HORIZONTAL_FIXED = 1, KF.RIG_MODE_NONE = 0, KF.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, KF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, KF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, KF.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, KF.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, KF.RIG_MODE_VR = 20, KF.RIG_MODE_CUSTOM = 22, KF.MAX_SUPPORTED_UV_SETS = 6, KF.GL_ALPHA_EQUATION_ADD = 32774, KF.GL_ALPHA_EQUATION_MIN = 32775, KF.GL_ALPHA_EQUATION_MAX = 32776, KF.GL_ALPHA_EQUATION_SUBTRACT = 32778, KF.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, KF.GL_ALPHA_FUNCTION_SRC = 768, KF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, KF.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, KF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, KF.GL_ALPHA_FUNCTION_DST_ALPHA = 772, KF.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, KF.GL_ALPHA_FUNCTION_DST_COLOR = 774, KF.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, KF.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, KF.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, KF.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, KF.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, KF.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, KF.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, KF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, KF.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, KF.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, KF.SnippetUrl = "https://snippet.babylonjs.com", KF.FOGMODE_NONE = 0, KF.FOGMODE_EXP = 1, KF.FOGMODE_EXP2 = 2, KF.FOGMODE_LINEAR = 3, KF.BYTE = 5120, KF.UNSIGNED_BYTE = 5121, KF.SHORT = 5122, KF.UNSIGNED_SHORT = 5123, KF.INT = 5124, KF.UNSIGNED_INT = 5125, KF.FLOAT = 5126, KF.HALF_FLOAT = 5131, KF.PositionKind = "position", KF.NormalKind = "normal", KF.TangentKind = "tangent", KF.UVKind = "uv", KF.UV2Kind = "uv2", KF.UV3Kind = "uv3", KF.UV4Kind = "uv4", KF.UV5Kind = "uv5", KF.UV6Kind = "uv6", KF.ColorKind = "color", KF.ColorInstanceKind = "instanceColor", KF.MatricesIndicesKind = "matricesIndices", KF.MatricesWeightsKind = "matricesWeights", KF.MatricesIndicesExtraKind = "matricesIndicesExtra", KF.MatricesWeightsExtraKind = "matricesWeightsExtra", KF.ANIMATIONTYPE_FLOAT = 0, KF.ANIMATIONTYPE_VECTOR3 = 1, KF.ANIMATIONTYPE_QUATERNION = 2, KF.ANIMATIONTYPE_MATRIX = 3, KF.ANIMATIONTYPE_COLOR3 = 4, KF.ANIMATIONTYPE_COLOR4 = 7, KF.ANIMATIONTYPE_VECTOR2 = 5, KF.ANIMATIONTYPE_SIZE = 6, KF.ShadowMinZ = 0, KF.ShadowMaxZ = 1e4, KF.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, KF.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  56401: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(43715),
      iF = IF(43678);
    let bF = (() => {
      var FF;
      let cF, IF, bF, oF, rF = uF.c,
        GF = [];
      return FF = class extends rF {
        constructor() {
          super(...arguments), this._position = (0, KF.h)(this, GF), this._needProjectionMatrixCompute = !0, this._viewMatrix = AF.e.Identity(), this._projectionMatrix = AF.e.Identity()
        }
        _setPosition(FF) {
          this._position = FF
        }
        get position() {
          return this._position
        }
        set position(FF) {
          this._setPosition(FF)
        }
        _setDirection(FF) {
          this._direction = FF
        }
        get direction() {
          return this._direction
        }
        set direction(FF) {
          this._setDirection(FF)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(FF) {
          this._shadowMinZ = FF, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(FF) {
          this._shadowMaxZ = FF, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = AF.o.Zero()), AF.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = AF.o.Zero()), AF.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(FF) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(FF) {
          return this.direction = AF.o.Normalize(FF.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const FF = AF.o.Cross(this.direction, iF.d.Y),
            cF = AF.o.Cross(FF, this.direction);
          return AF.o.RotationFromAxis(FF, cF, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = AF.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(FF) {
          return !FF && this.isSynchronized() ? (this._currentRenderId = this.vN().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.vy(this.position), this._worldMatrix || (this._worldMatrix = AF.e.Identity()), AF.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(FF) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : FF?.minZ || 0
        }
        getDepthMaxZ(FF) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : FF?.maxZ || 1e4
        }
        setShadowProjectionMatrix(FF, cF, IF) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(cF, IF, FF) : this._setDefaultShadowProjectionMatrix(FF, cF, IF), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(FF) {
          const cF = AF.l.vY[0];
          let IF = this.position;
          this.computeTransformedInformation() && (IF = this.transformedPosition), AF.o.NormalizeToRef(this.getShadowDirection(FF), cF), 1 === Math.abs(AF.o.Dot(cF, AF.o.Up())) && (cF.z = 1e-13);
          const KF = AF.l.vY[1];
          return IF.addToRef(cF, KF), AF.e.LookAtLHToRef(IF, KF, AF.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(FF, cF) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, FF ?? this._viewMatrix, cF ?? []), this._projectionMatrix
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(rF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, sF.I)()], IF = [(0, sF.I)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], (0, KF.f)(FF, null, cF, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: FF => "position" in FF,
            get: FF => FF.position
          },
          metadata: AF
        }, null, GF), (0, KF.f)(FF, null, IF, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: FF => "direction" in FF,
            get: FF => FF.direction
          },
          metadata: AF
        }, null, GF), (0, KF.f)(FF, null, bF, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "shadowMinZ" in FF,
            get: FF => FF.shadowMinZ
          },
          metadata: AF
        }, null, GF), (0, KF.f)(FF, null, oF, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "shadowMaxZ" in FF,
            get: FF => FF.shadowMaxZ
          },
          metadata: AF
        }, null, GF), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF
    })()
  },
  56427: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(43929);
    class sF extends KF.e {
      constructor(FF, cF, IF, sF, AF) {
        let uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          bF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          rF = arguments.length > 9 ? arguments[9] : void 0,
          GF = arguments.length > 10 ? arguments[10] : void 0,
          kF = arguments.length > 11 ? arguments[11] : void 0,
          QF = arguments.length > 12 ? arguments[12] : void 0;
        super(null, AF, !uF, iF, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, rF), this.format = sF, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== oF || (bF = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== oF || (bF = 1), this._texture = this._engine.createRawTexture(FF, cF, IF, sF, uF, iF, bF, null, oF, rF ?? 0, GF ?? !1, QF), this.wrapU = KF.e.CLAMP_ADDRESSMODE, this.wrapV = KF.e.CLAMP_ADDRESSMODE, this._waitingForData = !!kF && !FF)
      }
      update(FF) {
        this.updateMipLevel(FF, 0)
      }
      updateMipLevel(FF, cF) {
        this._getEngine().updateRawTexture(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, cF), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const FF = new sF(null, this.getSize().width, this.getSize().height, this.format, this.vN(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return FF._texture = this._texture, this._texture.incrementReferences(), FF
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 1, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 2, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 0, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 4, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 5, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(FF, cF, IF, KF) {
        return new sF(FF, cF, IF, 5, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(FF, cF, IF, AF) {
        let uF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : KF.e.TRILINEAR_SAMPLINGMODE;
        return new sF(FF, cF, IF, 6, AF, uF, iF, bF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(FF, cF, IF, AF) {
        let uF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          bF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : KF.e.TRILINEAR_SAMPLINGMODE;
        return new sF(FF, cF, IF, 6, AF, uF, iF, bF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  56454: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF.e
    });
    var KF = IF(43902);
    (0, KF.g)()
  },
  56410: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF.b
    });
    var KF = IF(43914);
    (0, KF.c)()
  },
  43914: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      c: () => zF
    });
    var KF, sF, AF = IF(40184),
      uF = IF(43592),
      iF = IF(43865),
      bF = IF(43922),
      oF = IF(43757),
      rF = IF(43926),
      GF = IF(43351);
    class kF extends iF.b {
      _isShaderMaterial(FF) {
        return !!FF && "ShaderMaterial" === FF.getClassName()
      }
      constructor(FF) {
        let cF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          KF = arguments.length > 5 ? arguments[5] : void 0,
          sF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 ? arguments[7] : void 0;
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, cF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = KF, this.useVertexAlpha = sF, this.color = new AF.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, cF && (this.color = cF.color.clone(), this.alpha = cF.alpha, this.useVertexColor = cF.useVertexColor, this.useVertexAlpha = cF.useVertexAlpha), this.intersectionThreshold = .1;
        const bF = {
          attributes: [uF.o.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? bF.defines.push("#define VERTEXALPHA") : bF.needAlphaBlending = !1, this.useVertexColor ? (bF.defines.push("#define VERTEXCOLOR"), bF.attributes.push(uF.o.ColorKind)) : (bF.uniforms.push("color"), this._color4 = new AF.e), iF) this.material = iF;
        else {
          this.vN().gY().isWebGPU && !kF.ForceGLSL && (this._shaderLanguage = 1), bF.shaderLanguage = this._shaderLanguage, bF.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([IF.e(696).then((() => IF(57394))), IF.e(702).then((() => IF(57400)))]) : await Promise.all([IF.e(678).then((() => IF(57408))), IF.e(684).then((() => IF(57414)))])
          };
          const FF = new rF.o("colorShader", this.vN(), "color", bF, !1);
          FF.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(FF)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(FF) {
        const cF = this.material;
        if (cF === FF) return;
        const IF = cF && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(FF), IF && cF?.dispose()
      }
      _setInternalMaterial(FF) {
        this._setMaterial(FF), this.material && (this.material.fillMode = oF.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(FF) {}
      _bind(FF, cF) {
        if (!this._geometry) return this;
        const IF = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(cF, IF) : this._geometry._bind(cF, IF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: FF,
            g: cF,
            b: IF
          } = this.color;
          this._color4.set(FF, cF, IF, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(FF, cF, IF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const KF = this.vN().gY();
        return this._unIndexed ? KF.drawArraysType(oF.c.LineListDrawMode, FF.verticesStart, FF.verticesCount, IF) : KF.drawElementsType(oF.c.LineListDrawMode, FF.indexStart, FF.indexCount, IF), this
      }
      dispose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || cF) && this.material?.dispose(!1, !1, !0), super.dispose(FF)
      }
      clone(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (cF && void 0 === cF._addToSceneRootNodes) {
          const IF = cF;
          return IF.source = this, new kF(FF, this.vN(), IF.parent, IF.source, IF.doNotCloneChildren)
        }
        return new kF(FF, this.vN(), cF, this, IF)
      }
      createInstance(FF) {
        const cF = new QF(FF, this);
        if (this.cW) {
          cF.cW = {};
          for (const FF in this.cW) cF.cW[FF] = this.cW[FF]
        }
        return cF
      }
      serialize(FF) {
        super.serialize(FF), FF.color = this.color.fuF(), FF.alpha = this.alpha
      }
      static Parse(FF, cF) {
        const IF = new kF(FF.name, cF);
        return IF.color = AF.d.FromArray(FF.color), IF.alpha = FF.alpha, IF
      }
    }
    kF.ForceGLSL = !1;
    class QF extends bF.b {
      constructor(FF, cF) {
        super(FF, cF), this.intersectionThreshold = cF.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let YF = !1;

    function zF() {
      YF || (YF = !0, iF.b._LinesMeshParser = (FF, cF) => kF.Parse(FF, cF))
    }(KF = kF.prototype).enableEdgesRendering ?? (KF.enableEdgesRendering = (0, GF.h)("LinesMesh", "enableEdgesRendering")), (sF = QF.prototype).enableEdgesRendering ?? (sF.enableEdgesRendering = (0, GF.h)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);