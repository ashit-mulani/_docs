export async function tryCatch(func) {
  try {
    return {
      success: true,
      data: await func(),
      error: null,
    };
  } catch (error) {
    // console.error(error);
    return {
      success: false,
      data: null,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }
}
