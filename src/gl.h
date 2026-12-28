// gl.h — desktop OpenGL headers and the GLSL version prologue.
//
// Linux and Windows load the entry points with GLEW. macOS exports all of them
// from its OpenGL framework, so the plugin links no GLEW there: OpenCPN.app does
// not bring one, and a Mac without Homebrew could not load the plugin.
//
// Shader bodies in the .cpp files carry no #version line; compile() prepends
// T57_GLSL_VERSION. OpenCPN provides the GL context; we only load entry points.
#pragma once
#ifdef __APPLE__
#include <OpenGL/gl.h>
#include <OpenGL/glext.h>
#else
#include <GL/glew.h>
#endif

// GLSL 1.20 / GL 2.1: OpenCPN provides a legacy compatibility context (macOS
// caps legacy GL at 2.1 / GLSL 1.20; a core profile would be needed for 3.30).
// So the shaders use attribute/varying/gl_FragColor and we bind attribute
// locations explicitly rather than with layout(location=…), and use no VAOs.
#define T57_GLSL_VERSION "#version 120\n"

#ifdef __APPLE__
static inline bool t57_gl_loader_init() { return true; }
#else
// Load GL entry points, running glewInit() ONCE (until it succeeds). glewInit is a
// heavy storm of symbol lookups (hundreds of entry points), and ensure_gl() runs per
// ChartRenderer — once per quilt cell, and again for every newly-visible cell as you
// pan. The entry points are global to the process GL context, so one
// successful init serves every renderer. Self-healing: retries if a call ever fails,
// so it never caches a bad result.
static inline bool t57_gl_loader_init() {
    static bool loaded = false;
    if (loaded)
        return true;
    glewExperimental = GL_TRUE;
    GLenum e = glewInit();
    // GLEW can report GLEW_ERROR_NO_GLX_DISPLAY under some setups yet still load every
    // entry point; accept that as long as the functions we use are present.
    if (e != GLEW_OK)
        glGetError();
    loaded = (e == GLEW_OK) || (glCreateProgram != nullptr && glGenBuffers != nullptr);
    return loaded;
}
#endif
