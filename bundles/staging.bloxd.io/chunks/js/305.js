export const id = 305;
export const ids = [305];
export const modules = {
  54434: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {}
    oC.AUTOSAMPLERSUFFIX = "Sampler", oC.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", oC.ALPHA_DISABLE = 0, oC.ALPHA_ADD = 1, oC.ALPHA_COMBINE = 2, oC.ALPHA_SUBTRACT = 3, oC.ALPHA_MULTIPLY = 4, oC.ALPHA_MAXIMIZED = 5, oC.ALPHA_ONEONE = 6, oC.ALPHA_PREMULTIPLIED = 7, oC.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, oC.ALPHA_INTERPOLATE = 9, oC.ALPHA_SCREENMODE = 10, oC.ALPHA_ONEONE_ONEONE = 11, oC.ALPHA_ALPHATOCOLOR = 12, oC.ALPHA_REVERSEONEMINUS = 13, oC.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, oC.ALPHA_ONEONE_ONEZERO = 15, oC.ALPHA_EXCLUSION = 16, oC.ALPHA_LAYER_ACCUMULATE = 17, oC.ALPHA_MIN = 18, oC.ALPHA_MAX = 19, oC.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, oC.ALPHA_REPLACE_COLOR = 21, oC.ALPHA_EQUATION_ADD = 0, oC.ALPHA_EQUATION_SUBSTRACT = 1, oC.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, oC.ALPHA_EQUATION_MAX = 3, oC.ALPHA_EQUATION_MIN = 4, oC.ALPHA_EQUATION_DARKEN = 5, oC.DELAYLOADSTATE_NONE = 0, oC.DELAYLOADSTATE_LOADED = 1, oC.DELAYLOADSTATE_LOADING = 2, oC.DELAYLOADSTATE_NOTLOADED = 4, oC.NEVER = 512, oC.ALWAYS = 519, oC.LESS = 513, oC.EQUAL = 514, oC.LEQUAL = 515, oC.GREATER = 516, oC.GEQUAL = 518, oC.NOTEQUAL = 517, oC.KEEP = 7680, oC.ZERO = 0, oC.REPLACE = 7681, oC.INCR = 7682, oC.DECR = 7683, oC.INVERT = 5386, oC.INCR_WRAP = 34055, oC.DECR_WRAP = 34056, oC.TEXTURE_CLAMP_ADDRESSMODE = 0, oC.TEXTURE_WRAP_ADDRESSMODE = 1, oC.TEXTURE_MIRROR_ADDRESSMODE = 2, oC.TEXTURE_REPETITION_NONE = 0, oC.TEXTURE_REPETITION_NOISE_BLEND = 1, oC.TEXTURE_REPETITION_HEX_TILING = 2, oC.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, oC.TEXTURE_REPETITION_VORONOI_BOMBING = 4, oC.TEXTURE_CREATIONFLAG_STORAGE = 1, oC.TEXTUREFORMAT_ALPHA = 0, oC.TEXTUREFORMAT_LUMINANCE = 1, oC.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, oC.TEXTUREFORMAT_RGB = 4, oC.TEXTUREFORMAT_RGBA = 5, oC.TEXTUREFORMAT_RED = 6, oC.TEXTUREFORMAT_R = 6, oC.TEXTUREFORMAT_R16_UNORM = 33322, oC.TEXTUREFORMAT_RG16_UNORM = 33324, oC.TEXTUREFORMAT_RGB16_UNORM = 32852, oC.TEXTUREFORMAT_RGBA16_UNORM = 32859, oC.TEXTUREFORMAT_R16_SNORM = 36760, oC.TEXTUREFORMAT_RG16_SNORM = 36761, oC.TEXTUREFORMAT_RGB16_SNORM = 36762, oC.TEXTUREFORMAT_RGBA16_SNORM = 36763, oC.TEXTUREFORMAT_RG = 7, oC.TEXTUREFORMAT_RED_INTEGER = 8, oC.TEXTUREFORMAT_R_INTEGER = 8, oC.TEXTUREFORMAT_RG_INTEGER = 9, oC.TEXTUREFORMAT_RGB_INTEGER = 10, oC.TEXTUREFORMAT_RGBA_INTEGER = 11, oC.TEXTUREFORMAT_BGRA = 12, oC.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, oC.TEXTUREFORMAT_DEPTH32_FLOAT = 14, oC.TEXTUREFORMAT_DEPTH16 = 15, oC.TEXTUREFORMAT_DEPTH24 = 16, oC.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, oC.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, oC.TEXTUREFORMAT_STENCIL8 = 19, oC.TEXTUREFORMAT_UNDEFINED = 4294967295, oC.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, oC.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, oC.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, oC.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, oC.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, oC.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, oC.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, oC.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, oC.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, oC.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, oC.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, oC.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, oC.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, oC.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, oC.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, oC.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, oC.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, oC.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, oC.TEXTURETYPE_UNSIGNED_BYTE = 0, oC.TEXTURETYPE_UNSIGNED_INT = 0, oC.TEXTURETYPE_FLOAT = 1, oC.TEXTURETYPE_HALF_FLOAT = 2, oC.TEXTURETYPE_BYTE = 3, oC.TEXTURETYPE_SHORT = 4, oC.TEXTURETYPE_UNSIGNED_SHORT = 5, oC.TEXTURETYPE_INT = 6, oC.TEXTURETYPE_UNSIGNED_INTEGER = 7, oC.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, oC.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, oC.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, oC.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, oC.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, oC.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, oC.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, oC.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, oC.TEXTURETYPE_UNDEFINED = 16, oC.TEXTURE_2D = 3553, oC.TEXTURE_2D_ARRAY = 35866, oC.TEXTURE_CUBE_MAP = 34067, oC.TEXTURE_CUBE_MAP_ARRAY = 3735928559, oC.TEXTURE_3D = 32879, oC.TEXTURE_NEAREST_SAMPLINGMODE = 1, oC.TEXTURE_NEAREST_NEAREST = 1, oC.TEXTURE_BILINEAR_SAMPLINGMODE = 2, oC.TEXTURE_LINEAR_LINEAR = 2, oC.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, oC.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, oC.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, oC.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, oC.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, oC.TEXTURE_NEAREST_LINEAR = 7, oC.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, oC.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, oC.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, oC.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, oC.TEXTURE_LINEAR_NEAREST = 12, oC.TEXTURE_EXPLICIT_MODE = 0, oC.TEXTURE_SPHERICAL_MODE = 1, oC.TEXTURE_PLANAR_MODE = 2, oC.TEXTURE_CUBIC_MODE = 3, oC.TEXTURE_PROJECTION_MODE = 4, oC.TEXTURE_SKYBOX_MODE = 5, oC.TEXTURE_INVCUBIC_MODE = 6, oC.TEXTURE_EQUIRECTANGULAR_MODE = 7, oC.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, oC.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, oC.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, oC.TEXTURE_FILTERING_QUALITY_HIGH = 64, oC.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, oC.TEXTURE_FILTERING_QUALITY_LOW = 8, oC.SCALEMODE_FLOOR = 1, oC.SCALEMODE_NEAREST = 2, oC.SCALEMODE_CEILING = 3, oC.MATERIAL_TextureDirtyFlag = 1, oC.MATERIAL_LightDirtyFlag = 2, oC.MATERIAL_FresnelDirtyFlag = 4, oC.MATERIAL_AttributesDirtyFlag = 8, oC.MATERIAL_MiscDirtyFlag = 16, oC.MATERIAL_PrePassDirtyFlag = 32, oC.MATERIAL_ImageProcessingDirtyFlag = 64, oC.MATERIAL_AllDirtyFlag = 127, oC.MATERIAL_TriangleFillMode = 0, oC.MATERIAL_WireFrameFillMode = 1, oC.MATERIAL_PointFillMode = 2, oC.MATERIAL_PointListDrawMode = 3, oC.MATERIAL_LineListDrawMode = 4, oC.MATERIAL_LineLoopDrawMode = 5, oC.MATERIAL_LineStripDrawMode = 6, oC.MATERIAL_TriangleStripDrawMode = 7, oC.MATERIAL_TriangleFanDrawMode = 8, oC.MATERIAL_ClockWiseSideOrientation = 0, oC.MATERIAL_CounterClockWiseSideOrientation = 1, oC.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, oC.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, oC.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, oC.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, oC.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, oC.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, oC.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, oC.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, oC.ACTION_NothingTrigger = 0, oC.ACTION_OnPickTrigger = 1, oC.ACTION_OnLeftPickTrigger = 2, oC.ACTION_OnRightPickTrigger = 3, oC.ACTION_OnCenterPickTrigger = 4, oC.ACTION_OnPickDownTrigger = 5, oC.ACTION_OnDoublePickTrigger = 6, oC.ACTION_OnPickUpTrigger = 7, oC.ACTION_OnPickOutTrigger = 16, oC.ACTION_OnLongPressTrigger = 8, oC.ACTION_OnPointerOverTrigger = 9, oC.ACTION_OnPointerOutTrigger = 10, oC.ACTION_OnEveryFrameTrigger = 11, oC.ACTION_OnIntersectionEnterTrigger = 12, oC.ACTION_OnIntersectionExitTrigger = 13, oC.ACTION_OnKeyDownTrigger = 14, oC.ACTION_OnKeyUpTrigger = 15, oC.PARTICLES_BILLBOARDMODE_Y = 2, oC.PARTICLES_BILLBOARDMODE_ALL = 7, oC.PARTICLES_BILLBOARDMODE_STRETCHED = 8, oC.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, oC.MESHES_CULLINGSTRATEGY_STANDARD = 0, oC.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, oC.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, oC.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, oC.SCENELOADER_NO_LOGGING = 0, oC.SCENELOADER_MINIMAL_LOGGING = 1, oC.SCENELOADER_SUMMARY_LOGGING = 2, oC.SCENELOADER_DETAILED_LOGGING = 3, oC.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, oC.PREPASS_POSITION_TEXTURE_TYPE = 1, oC.PREPASS_VELOCITY_TEXTURE_TYPE = 2, oC.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, oC.PREPASS_COLOR_TEXTURE_TYPE = 4, oC.PREPASS_DEPTH_TEXTURE_TYPE = 5, oC.PREPASS_NORMAL_TEXTURE_TYPE = 6, oC.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, oC.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, oC.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, oC.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, oC.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, oC.PREPASS_ALBEDO_TEXTURE_TYPE = 12, oC.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, oC.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, oC.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, oC.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, oC.BUFFER_CREATIONFLAG_READ = 1, oC.BUFFER_CREATIONFLAG_WRITE = 2, oC.BUFFER_CREATIONFLAG_READWRITE = 3, oC.BUFFER_CREATIONFLAG_UNIFORM = 4, oC.BUFFER_CREATIONFLAG_VERTEX = 8, oC.BUFFER_CREATIONFLAG_INDEX = 16, oC.BUFFER_CREATIONFLAG_STORAGE = 32, oC.BUFFER_CREATIONFLAG_INDIRECT = 64, oC.RENDERPASS_MAIN = 0, oC.INPUT_ALT_KEY = 18, oC.INPUT_CTRL_KEY = 17, oC.INPUT_META_KEY1 = 91, oC.INPUT_META_KEY2 = 92, oC.INPUT_META_KEY3 = 93, oC.INPUT_SHIFT_KEY = 16, oC.SNAPSHOTRENDERING_STANDARD = 0, oC.SNAPSHOTRENDERING_FAST = 1, oC.PERSPECTIVE_CAMERA = 0, oC.ORTHOGRAPHIC_CAMERA = 1, oC.FOVMODE_VERTICAL_FIXED = 0, oC.FOVMODE_HORIZONTAL_FIXED = 1, oC.RIG_MODE_NONE = 0, oC.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, oC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, oC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, oC.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, oC.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, oC.RIG_MODE_VR = 20, oC.RIG_MODE_CUSTOM = 22, oC.MAX_SUPPORTED_UV_SETS = 6, oC.GL_ALPHA_EQUATION_ADD = 32774, oC.GL_ALPHA_EQUATION_MIN = 32775, oC.GL_ALPHA_EQUATION_MAX = 32776, oC.GL_ALPHA_EQUATION_SUBTRACT = 32778, oC.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, oC.GL_ALPHA_FUNCTION_SRC = 768, oC.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, oC.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, oC.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, oC.GL_ALPHA_FUNCTION_DST_ALPHA = 772, oC.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, oC.GL_ALPHA_FUNCTION_DST_COLOR = 774, oC.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, oC.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, oC.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, oC.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, oC.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, oC.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, oC.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, oC.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, oC.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, oC.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, oC.SnippetUrl = "https://snippet.babylonjs.com", oC.FOGMODE_NONE = 0, oC.FOGMODE_EXP = 1, oC.FOGMODE_EXP2 = 2, oC.FOGMODE_LINEAR = 3, oC.BYTE = 5120, oC.UNSIGNED_BYTE = 5121, oC.SHORT = 5122, oC.UNSIGNED_SHORT = 5123, oC.INT = 5124, oC.UNSIGNED_INT = 5125, oC.FLOAT = 5126, oC.HALF_FLOAT = 5131, oC.PositionKind = "position", oC.NormalKind = "normal", oC.TangentKind = "tangent", oC.UVKind = "uv", oC.UV2Kind = "uv2", oC.UV3Kind = "uv3", oC.UV4Kind = "uv4", oC.UV5Kind = "uv5", oC.UV6Kind = "uv6", oC.ColorKind = "color", oC.ColorInstanceKind = "instanceColor", oC.MatricesIndicesKind = "matricesIndices", oC.MatricesWeightsKind = "matricesWeights", oC.MatricesIndicesExtraKind = "matricesIndicesExtra", oC.MatricesWeightsExtraKind = "matricesWeightsExtra", oC.ANIMATIONTYPE_FLOAT = 0, oC.ANIMATIONTYPE_VECTOR3 = 1, oC.ANIMATIONTYPE_QUATERNION = 2, oC.ANIMATIONTYPE_MATRIX = 3, oC.ANIMATIONTYPE_COLOR3 = 4, oC.ANIMATIONTYPE_COLOR4 = 7, oC.ANIMATIONTYPE_VECTOR2 = 5, oC.ANIMATIONTYPE_SIZE = 6, oC.ShadowMinZ = 0, oC.ShadowMaxZ = 1e4, oC.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, oC.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  54413: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(42801),
      KC = lC(42772);
    let LC = (() => {
      var CC;
      let DC, lC, LC, vC, bC = AC.e,
        cC = [];
      return CC = class extends bC {
        constructor() {
          super(...arguments), this._position = (0, oC.k)(this, cC), this._needProjectionMatrixCompute = !0, this._viewMatrix = PC.d.Identity(), this._projectionMatrix = PC.d.Identity()
        }
        _setPosition(CC) {
          this._position = CC
        }
        get position() {
          return this._position
        }
        set position(CC) {
          this._setPosition(CC)
        }
        _setDirection(CC) {
          this._direction = CC
        }
        get direction() {
          return this._direction
        }
        set direction(CC) {
          this._setDirection(CC)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(CC) {
          this._shadowMinZ = CC, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(CC) {
          this._shadowMaxZ = CC, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = PC.k.Zero()), PC.k.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = PC.k.Zero()), PC.k.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(CC) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(CC) {
          return this.direction = PC.k.Normalize(CC.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const CC = PC.k.Cross(this.direction, KC.c.Y),
            DC = PC.k.Cross(CC, this.direction);
          return PC.k.RotationFromAxis(CC, DC, this.direction)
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
          super._initCache(), this._cache.position = PC.k.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(CC) {
          return !CC && this.isSynchronized() ? (this._currentRenderId = this.YV().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.mF(this.position), this._worldMatrix || (this._worldMatrix = PC.d.Identity()), PC.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(CC) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : CC?.minZ || 0
        }
        getDepthMaxZ(CC) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : CC?.maxZ || 1e4
        }
        setShadowProjectionMatrix(CC, DC, lC) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(DC, lC, CC) : this._setDefaultShadowProjectionMatrix(CC, DC, lC), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(CC) {
          const DC = PC.g.tQ[0];
          let lC = this.position;
          this.computeTransformedInformation() && (lC = this.transformedPosition), PC.k.NormalizeToRef(this.getShadowDirection(CC), DC), 1 === Math.abs(PC.k.Dot(DC, PC.k.Up())) && (DC.z = 1e-13);
          const oC = PC.g.tQ[1];
          return lC.addToRef(DC, oC), PC.d.LookAtLHToRef(lC, oC, PC.k.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(CC, DC) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, CC ?? this._viewMatrix, DC ?? []), this._projectionMatrix
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(bC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, aC.F)()], lC = [(0, aC.F)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], (0, oC.g)(CC, null, DC, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: CC => "position" in CC,
            get: CC => CC.position
          },
          metadata: PC
        }, null, cC), (0, oC.g)(CC, null, lC, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: CC => "direction" in CC,
            get: CC => CC.direction
          },
          metadata: PC
        }, null, cC), (0, oC.g)(CC, null, LC, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "shadowMinZ" in CC,
            get: CC => CC.shadowMinZ
          },
          metadata: PC
        }, null, cC), (0, oC.g)(CC, null, vC, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "shadowMaxZ" in CC,
            get: CC => CC.shadowMaxZ
          },
          metadata: PC
        }, null, cC), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC
    })()
  },
  54429: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(43006);
    class aC extends oC.c {
      constructor(CC, DC, lC, aC, PC) {
        let AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          LC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          bC = arguments.length > 9 ? arguments[9] : void 0,
          cC = arguments.length > 10 ? arguments[10] : void 0,
          hC = arguments.length > 11 ? arguments[11] : void 0,
          kC = arguments.length > 12 ? arguments[12] : void 0;
        super(null, PC, !AC, KC, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, bC), this.format = aC, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== vC || (LC = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== vC || (LC = 1), this._texture = this._engine.createRawTexture(CC, DC, lC, aC, AC, KC, LC, null, vC, bC ?? 0, cC ?? !1, kC), this.wrapU = oC.c.CLAMP_ADDRESSMODE, this.wrapV = oC.c.CLAMP_ADDRESSMODE, this._waitingForData = !!hC && !CC)
      }
      update(CC) {
        this.updateMipLevel(CC, 0)
      }
      updateMipLevel(CC, DC) {
        this._getEngine().updateRawTexture(this._texture, CC, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, DC), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const CC = new aC(null, this.getSize().width, this.getSize().height, this.format, this.YV(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return CC._texture = this._texture, this._texture.incrementReferences(), CC
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 1, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 2, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 0, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 4, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 5, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(CC, DC, lC, oC) {
        return new aC(CC, DC, lC, 5, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(CC, DC, lC, PC) {
        let AC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          LC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oC.c.TRILINEAR_SAMPLINGMODE;
        return new aC(CC, DC, lC, 6, PC, AC, KC, LC, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(CC, DC, lC, PC) {
        let AC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          LC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oC.c.TRILINEAR_SAMPLINGMODE;
        return new aC(CC, DC, lC, 6, PC, AC, KC, LC, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  54469: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.c
    });
    var oC = lC(42968);
    (0, oC.e)()
  },
  54419: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.c
    });
    var oC = lC(42991);
    (0, oC.g)()
  },
  42991: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => rC
    });
    var oC, aC, PC = lC(39268),
      AC = lC(42704),
      KC = lC(42942),
      LC = lC(42998),
      vC = lC(42843),
      bC = lC(43001),
      cC = lC(42405);
    class hC extends KC.b {
      _isShaderMaterial(CC) {
        return !!CC && "ShaderMaterial" === CC.getClassName()
      }
      constructor(CC) {
        let DC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          oC = arguments.length > 5 ? arguments[5] : void 0,
          aC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 ? arguments[7] : void 0;
        super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DC, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = oC, this.useVertexAlpha = aC, this.color = new PC.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, DC && (this.color = DC.color.clone(), this.alpha = DC.alpha, this.useVertexColor = DC.useVertexColor, this.useVertexAlpha = DC.useVertexAlpha), this.intersectionThreshold = .1;
        const LC = {
          attributes: [AC.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? LC.defines.push("#define VERTEXALPHA") : LC.needAlphaBlending = !1, this.useVertexColor ? (LC.defines.push("#define VERTEXCOLOR"), LC.attributes.push(AC.l.ColorKind)) : (LC.uniforms.push("color"), this._color4 = new PC.f), KC) this.material = KC;
        else {
          this.YV().eQ().isWebGPU && !hC.ForceGLSL && (this._shaderLanguage = 1), LC.shaderLanguage = this._shaderLanguage, LC.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([lC.e(668).then((() => lC(55406))), lC.e(674).then((() => lC(55415)))]) : await Promise.all([lC.e(650).then((() => lC(55424))), lC.e(656).then((() => lC(55432)))])
          };
          const CC = new bC.o("colorShader", this.YV(), "color", LC, !1);
          CC.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(CC)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(CC) {
        const DC = this.material;
        if (DC === CC) return;
        const lC = DC && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(CC), lC && DC?.dispose()
      }
      _setInternalMaterial(CC) {
        this._setMaterial(CC), this.material && (this.material.fillMode = vC.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(CC) {}
      _bind(CC, DC) {
        if (!this._geometry) return this;
        const lC = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DC, lC) : this._geometry._bind(DC, lC, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: CC,
            g: DC,
            b: lC
          } = this.color;
          this._color4.set(CC, DC, lC, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(CC, DC, lC) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const oC = this.YV().eQ();
        return this._unIndexed ? oC.drawArraysType(vC.b.LineListDrawMode, CC.verticesStart, CC.verticesCount, lC) : oC.drawElementsType(vC.b.LineListDrawMode, CC.indexStart, CC.indexCount, lC), this
      }
      dispose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DC) && this.material?.dispose(!1, !1, !0), super.dispose(CC)
      }
      clone(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (DC && void 0 === DC._addToSceneRootNodes) {
          const lC = DC;
          return lC.source = this, new hC(CC, this.YV(), lC.parent, lC.source, lC.doNotCloneChildren)
        }
        return new hC(CC, this.YV(), DC, this, lC)
      }
      createInstance(CC) {
        const DC = new kC(CC, this);
        if (this.vW) {
          DC.vW = {};
          for (const CC in this.vW) DC.vW[CC] = this.vW[CC]
        }
        return DC
      }
      serialize(CC) {
        super.serialize(CC), CC.color = this.color.OaC(), CC.alpha = this.alpha
      }
      static Parse(CC, DC) {
        const lC = new hC(CC.name, DC);
        return lC.color = PC.e.FromArray(CC.color), lC.alpha = CC.alpha, lC
      }
    }
    hC.ForceGLSL = !1;
    class kC extends LC.c {
      constructor(CC, DC) {
        super(CC, DC), this.intersectionThreshold = DC.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let QC = !1;

    function rC() {
      QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
    }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);