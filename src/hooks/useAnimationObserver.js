import { useEffect } from 'react'

/**
 * @param {Object} props
 * @param {string} props.wrapper - The wrapper selector
 * @param {Object[]} props.targets
 * @param {string} props.targets[].target - The target selector
 * @param {string} props.targets[].animation - The animation class
 */
export default function useAnimationObserver({ wrapper, targets = [] }) {
  const run = ({ entry, target, animation }) => {
    const ele = entry.target.querySelector(target)
    const classes = animation.split(' ')
    if (entry.isIntersecting) {
      ele.classList.add(...classes, 'animate__animated')
      return
    }

    ele.classList.remove(...classes, 'animate__animated')
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        targets.forEach(({ target, animation }) => {
          run({ entry, target, animation })
        })
      })
    })

    observer.observe(document.querySelector(wrapper))
  }, [targets, wrapper])
}
