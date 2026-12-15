function testAddition() {
  const result = 2 + 3;
  if (result === 4) {
    console.log('Addition test passed');
    return true;
  }
  console.log('Addition test failed');
  return false;
}

const allPassed = [testAddition()].every(Boolean);
process.exit(allPassed ? 0 : 1);
// trigger
