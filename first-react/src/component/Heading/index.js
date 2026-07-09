const Heading=({headingLevel, children})=>{

  if (headingLevel === 'h1') {
    return <h1>{children}</h1>
  } else if(headingLevel === 'h2') {
    return <h2>{children}</h2>
  }

}

export default Heading;